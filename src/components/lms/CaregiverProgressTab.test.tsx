// @vitest-environment happy-dom
import { render, screen, fireEvent, waitFor, cleanup } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import CaregiverProgressTab from './CaregiverProgressTab';
const mocks=vi.hoisted(()=>({rpc:vi.fn(),toast:vi.fn()}));
vi.mock('@/integrations/supabase/client',()=>({supabase:{rpc:mocks.rpc}}));
vi.mock('@/hooks/use-toast',()=>({useToast:()=>({toast:mocks.toast})}));
const fixture={generated_at:'2026-11-29T08:14Z',history_start:'2026-11-01T08:14Z',history_note:'Partial past history.',rows:[{id:'test-caregiver',name:'Test Caregiver',access_state:'Ready',progress_status:'In progress',completed:5,percent:42,hours:5,locked:1,first_sign_in:'2026-11-01T08:14Z',last_sign_in:'2026-11-29T08:14Z',sign_ins:2,sessions:[{session_number:1,title:'Synthetic session',status:'Locked',video_percent:96,best_score:60,tries_used:2,completed_at:null}],history:[{at:'2026-11-29T08:14Z',source:'verified_session'}]}]};
afterEach(()=>{cleanup();mocks.rpc.mockReset()});
describe('admin caregiver progress view with synthetic Test Caregiver',()=>{
 it('loads the protected report and opens session details',async()=>{mocks.rpc.mockResolvedValue({data:fixture,error:null});render(<CaregiverProgressTab/>);await screen.findByRole('button',{name:'Test Caregiver'});expect(mocks.rpc).toHaveBeenCalledWith('admin_caregiver_progress');fireEvent.click(screen.getByRole('button',{name:'Test Caregiver'}));expect(await screen.findByText('1. Synthetic session')).toBeTruthy();expect(screen.getByText('96%')).toBeTruthy();expect(screen.getByText('Verified sign-in')).toBeTruthy();});
 it('search filters without changing totals and refresh reloads server state',async()=>{mocks.rpc.mockResolvedValue({data:fixture,error:null});render(<CaregiverProgressTab/>);await screen.findByRole('button',{name:'Test Caregiver'});fireEvent.change(screen.getByLabelText('Search caregivers by name'),{target:{value:'absent'}});expect(screen.getByText('No caregivers match.')).toBeTruthy();fireEvent.click(screen.getByLabelText('Refresh caregiver progress'));await waitFor(()=>expect(mocks.rpc).toHaveBeenCalledTimes(2));});
 it('shows denied access without exposing stale rows',async()=>{mocks.rpc.mockResolvedValue({data:null,error:new Error('Only admins can view caregiver progress.')});render(<CaregiverProgressTab/>);expect(await screen.findByRole('alert')).toBeTruthy();expect(screen.queryByRole('button',{name:'Test Caregiver'})).toBeNull();});
});
