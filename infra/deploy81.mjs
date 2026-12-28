// Run only in a dedicated Workers Builds project for the pilot.
import {readFileSync,writeFileSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
const config=JSON.parse(readFileSync('wrangler.jsonc','utf8'))
if(process.env.ENABLE_REVE_CRON==='1'){config.vars={...config.vars,ENABLE_REVE_RECOVERY:'1'};config.triggers={crons:['*/12 * * * *']}}
if(process.env.ENABLE_MRG_DOMAIN==='1'){
 config.workers_dev=true
 config.routes=[{pattern:'vidreresama.mrgstudio.es',custom_domain:true}]
}
const binding=config.d1_databases[0]
if(!/^[a-f0-9]{8}(-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(process.env.D1_ID||''))throw Error('Missing D1_ID for vidreres-pilot')
binding.database_id=process.env.D1_ID
const file='wrangler.local.json'
writeFileSync(file,JSON.stringify(config))
const run=(...args)=>execFileSync('node_modules/.bin/wrangler',[...args,'--config',file],{stdio:'inherit'})
run('deploy','--dry-run')
if(process.env.APPLY_APPROVED_MIGRATIONS==='1'&&process.env.APPROVED_THROUGH==='0011_preferences.sql')run('d1','migrations','apply','DB','--remote')
run('deploy','--keep-vars')
