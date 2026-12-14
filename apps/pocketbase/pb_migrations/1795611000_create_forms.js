migrate((app) => {
 const definitions = [
  { name: 'contact_requests', fields: [{ name: 'first_name', type: 'text', required: true, max: 100 }, { name: 'last_name', type: 'text', required: true, max: 100 }, { name: 'email', type: 'email', required: true }, { name: 'organization', type: 'text', max: 200 }, { name: 'request_type', type: 'text', required: true, max: 100 }, { name: 'message', type: 'text', max: 5000 }] },
  { name: 'newsletter_contacts', fields: [{ name: 'email', type: 'email', required: true }] }
 ];
 for (const definition of definitions) {
  let existing;
  try { existing = app.findCollectionByNameOrId(definition.name); } catch (_) { existing = null; }
  if (existing) continue;
  app.save(new Collection({ name: definition.name, type: 'base', listRule: null, viewRule: null, createRule: '@request.body.consent = true', updateRule: null, deleteRule: null, fields: [...definition.fields, { name: 'consent', type: 'bool', required: true }, { name: 'created', type: 'autodate', onCreate: true, onUpdate: false }, { name: 'updated', type: 'autodate', onCreate: true, onUpdate: true }] }));
 }
}, (app) => { for (const name of ['contact_requests', 'newsletter_contacts']) { app.delete(app.findCollectionByNameOrId(name)); } });
