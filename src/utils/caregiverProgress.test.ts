import { describe, expect, it } from 'vitest';
import { centralTime, progressCsv, progressTotals, sortProgress, type CaregiverProgressRow } from './caregiverProgress';
const row=(name='Test Caregiver', completed=5): CaregiverProgressRow=>({id:name,name,email:null,account_email:null,access_state:'Ready',progress_status:'In progress',completed,percent:Math.round(completed*100/12),hours:completed,locked:0,first_sign_in:null,last_sign_in:null,sign_ins:0,sessions:[],history:[]});
describe('caregiver progress reporting',()=>{
 it('counts 5 of the 12 required sessions as 42 percent and five hours',()=>{expect(progressTotals([row()]).average).toBe(42);expect(progressCsv([row()])).toContain('"5 of 12","42%","5 of 12"');});
 it('uses Central Time in winter',()=>{expect(centralTime('2026-11-29T08:14:00Z')).toBe('11/29/2026 2:14 AM');});
 it('uses Central daylight time in summer',()=>{expect(centralTime('2026-07-01T19:14:00Z')).toBe('07/01/2026 2:14 PM');});
 it.each(['asc','desc'] as const)('keeps missing dates last when sorting %s',direction=>{expect(sortProgress([row('Blank'),{...row('Dated'),first_sign_in:'2026-11-29T08:14:00Z'}],'first_sign_in',direction).map(r=>r.name)).toEqual(['Dated','Blank']);});
 it('sorts numbers numerically',()=>{expect(sortProgress([row('Ten',10),row('Two',2)],'completed','asc').map(r=>r.completed)).toEqual([2,10]);});
 it('exports only report columns without files or links',()=>{const csv=progressCsv([{...row(),email:'private@example.invalid',sessions:[{session_number:1,title:'Hidden',status:'Complete',completed:true,video_percent:100,best_score:100,tries_used:1,completed_at:null,locked:false}]}]);expect(csv).not.toContain('private@example.invalid');expect(csv).not.toContain('Hidden');expect(csv.split('\r\n')[0]?.split(',')).toHaveLength(10);});
 it('protects CSV from formulas',()=>{expect(progressCsv([row('=1+2')])).toContain('"\'=1+2"');});
 it('totals the four mutually exclusive status groups',()=>{const rows=['Never signed in','Signed in but not started','In progress','Complete'].map(progress_status=>({...row(),progress_status}));expect(progressTotals(rows)).toMatchObject({active:4,never:1,notStarted:1,inProgress:1,complete:1});});
});
