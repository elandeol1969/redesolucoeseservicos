onRecordAfterCreateSuccess((e) => {
 const escape = (value) => String(value || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
 try {
  const record = e.record;
  $app.newMailClient().send(new MailerMessage({ from: { name: 'Contato RED-e' }, to: [{ address: 'redesolucoes789@gmail.com' }], subject: 'Nova mensagem pelo site RED-e', html: '<h2>Nova solicitação de contato</h2><p>Nome: ' + escape(record.getString('first_name')) + ' ' + escape(record.getString('last_name')) + '</p><p>Email: ' + escape(record.getString('email')) + '</p><p>Organização: ' + escape(record.getString('organization')) + '</p><p>Tipo: ' + escape(record.getString('request_type')) + '</p><p>Mensagem: ' + escape(record.getString('message')) + '</p>' }));
 } catch (err) { $app.logger().error('Falha na notificação de contato', 'error', String(err)); }
 e.next();
}, 'contact_requests');
