// @vitest-environment happy-dom
import { render, screen, fireEvent, waitFor, cleanup, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import CaregiverProgressTab from './CaregiverProgressTab';
const mocks=vi.hoisted(()=>({rpc:vi.fn(),toast:vi.fn()}));
vi.mock('@/integrations/supabase/client',()=>({supabase:{rpc:mocks.rpc}}));
vi.mock('@/hooks/use-toast',()=>({useToast:()=>({toast:mocks.toast})}));
const fixture={generated_at:'2026-11-29T08:14Z',history_start:'2026-11-01T08:14Z',history_note:'Partial past history.',rows:[{id:'test-caregiver',name:'Test Caregiver',access_state:'Ready',progress_status:'In progress',completed:5,percent:42,hours:5,locked:1,first_sign_in:'2026-11-01T08:14Z',last_sign_in:'2026-11-29T08:14Z',sign_ins:2,sessions:[{session_number:1,title:'Synthetic session',status:'Locked',video_percent:96,best_score:60,tries_used:2,completed_at:null}],history:[{at:'2026-11-29T08:14Z',source:'verified_session'}]}]};
afterEach(()=>{cleanup();mocks.rpc.mockReset();vi.restoreAllMocks();vi.unstubAllGlobals()});
const groupedFixture={...fixture,rows:[
 {...fixture.rows[0],id:'test-a',name:'Test Caregiver A',progress_status:'Never signed in'},
 {...fixture.rows[0],id:'test-b',name:'Test Caregiver B',progress_status:'Never signed in'},
 ...['Signed in but not started','In progress','Complete'].map((progress_status,i)=>({...fixture.rows[0],id:`test-${i}`,name:`Test Caregiver ${i}`,progress_status})),
]};
const visibleRows=()=>screen.getAllByRole('row').slice(1).map(r=>within(r).getAllByRole('cell').slice(0,2).map(c=>c.textContent));
describe('admin caregiver progress view with synthetic Test Caregiver',()=>{
 it('loads the protected report and opens session details',async()=>{mocks.rpc.mockResolvedValue({data:fixture,error:null});render(<CaregiverProgressTab/>);await screen.findByRole('button',{name:'Test Caregiver'});expect(mocks.rpc).toHaveBeenCalledWith('admin_caregiver_progress');fireEvent.click(screen.getByRole('button',{name:'Test Caregiver'}));expect(await screen.findByText('1. Synthetic session')).toBeTruthy();expect(screen.getByText('96%')).toBeTruthy();expect(screen.getByText('Verified sign-in')).toBeTruthy();});
 it('search filters without changing totals and refresh reloads server state',async()=>{mocks.rpc.mockResolvedValue({data:fixture,error:null});render(<CaregiverProgressTab/>);await screen.findByRole('button',{name:'Test Caregiver'});fireEvent.change(screen.getByLabelText('Search caregivers by name'),{target:{value:'absent'}});expect(screen.getByText('No caregivers match.')).toBeTruthy();fireEvent.click(screen.getByLabelText('Refresh caregiver progress'));await waitFor(()=>expect(mocks.rpc).toHaveBeenCalledTimes(2));});
 it('shows denied access without exposing stale rows',async()=>{mocks.rpc.mockResolvedValue({data:null,error:new Error('Only admins can view caregiver progress.')});render(<CaregiverProgressTab/>);expect(await screen.findByRole('alert')).toBeTruthy();expect(screen.queryByRole('button',{name:'Test Caregiver'})).toBeNull();});
 it.each(['Never signed in','Signed in but not started','In progress','Complete'])('filters %s, scrolls to the list, and toggles back to everyone',async group=>{
  const scroll=vi.fn();vi.spyOn(HTMLElement.prototype,'scrollIntoView').mockImplementation(scroll);vi.stubGlobal('requestAnimationFrame',(cb:FrameRequestCallback)=>{cb(0);return 1;});
  mocks.rpc.mockResolvedValue({data:groupedFixture,error:null});render(<CaregiverProgressTab/>);await screen.findByRole('button',{name:'Test Caregiver A'});
  fireEvent.click(screen.getByRole('button',{name:group}));
  const expected=group==='Never signed in'?2:1;
  expect(visibleRows()).toHaveLength(expected);expect(screen.getByLabelText('Progress status filter').textContent).toBe(group);expect(screen.getByRole('button',{name:group}).getAttribute('aria-pressed')).toBe('true');expect(scroll).toHaveBeenCalled();
  fireEvent.click(screen.getByRole('button',{name:group}));expect(visibleRows()).toHaveLength(5);
  fireEvent.click(screen.getByRole('button',{name:group}));fireEvent.click(screen.getByRole('button',{name:'Active caregivers'}));expect(visibleRows()).toHaveLength(5);
 });
 it('keeps dropdown selection in sync with totals',async()=>{
  mocks.rpc.mockResolvedValue({data:groupedFixture,error:null});render(<CaregiverProgressTab/>);await screen.findByRole('button',{name:'Test Caregiver A'});
  fireEvent.click(screen.getByLabelText('Progress status filter'));fireEvent.click(await screen.findByRole('option',{name:'Complete'}));
  expect(visibleRows()).toEqual([['1','Test Caregiver 2']]);expect(screen.getByRole('button',{name:'Complete'}).getAttribute('aria-pressed')).toBe('true');
 });
 it('retains sorting and search, renumbers visible rows, and opens filtered details',async()=>{
  mocks.rpc.mockResolvedValue({data:groupedFixture,error:null});render(<CaregiverProgressTab/>);await screen.findByRole('button',{name:'Test Caregiver A'});
  fireEvent.click(screen.getByRole('button',{name:'Name'}));fireEvent.click(screen.getByRole('button',{name:'Never signed in'}));
  expect(visibleRows()).toEqual([['1','Test Caregiver B'],['2','Test Caregiver A']]);
  fireEvent.change(screen.getByLabelText('Search caregivers by name'),{target:{value:'Caregiver A'}});expect(visibleRows()).toEqual([['1','Test Caregiver A']]);
  fireEvent.click(screen.getByRole('button',{name:'Active caregivers'}));expect(visibleRows()).toEqual([['1','Test Caregiver A']]);
  fireEvent.click(screen.getByRole('button',{name:'Test Caregiver A'}));expect(await screen.findByText('1. Synthetic session')).toBeTruthy();
 });
 it('exports only visible numbered caregivers with a group-specific filename',async()=>{
  vi.useFakeTimers({toFake:['Date']});vi.setSystemTime(new Date('2026-11-29T06:25:00Z'));
  const create=vi.spyOn(URL,'createObjectURL').mockReturnValue('blob:synthetic');let filename='';vi.spyOn(HTMLAnchorElement.prototype,'click').mockImplementation(function(this: HTMLAnchorElement){filename=this.download;});
  try {mocks.rpc.mockResolvedValue({data:groupedFixture,error:null});render(<CaregiverProgressTab/>);await screen.findByRole('button',{name:'Test Caregiver A'});
   fireEvent.click(screen.getByRole('button',{name:'Never signed in'}));fireEvent.change(screen.getByLabelText('Search caregivers by name'),{target:{value:'Caregiver B'}});fireEvent.click(screen.getByRole('button',{name:'Export CSV'}));
   expect(filename).toBe('never-signed-in-2026-11-29.csv');const blob=create.mock.calls[0]?.[0];expect(blob).toBeInstanceOf(Blob);
   const csv=await (blob as Blob).text();expect(csv).toContain('"#"');expect(csv).toContain('"1","Test Caregiver B"');expect(csv).not.toContain('Test Caregiver A');expect(csv.split('\r\n')).toHaveLength(2);
  } finally {vi.useRealTimers();}
 });
});
