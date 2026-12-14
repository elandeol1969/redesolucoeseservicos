import { useId } from 'react';
import { useFormSubmission } from '@/hooks/use-form-submission';
import { STATIC_FORMS_API_KEY, STATIC_FORMS_URL, submitToStaticForms } from '@/lib/static-forms';
import { images } from '@/data/site';
import { Media } from '@/components/media';
export function Newsletter({ ocean = false }: { ocean?: boolean }) {
 const id = useId();
 const form = useFormSubmission({ submit: (_values, data) => submitToStaticForms(data) });
 return <section className={`newsletter ${ocean ? 'ocean-newsletter' : 'plain-newsletter'}`}>
 {ocean && <Media src={images.ocean} alt="Luz solar refletida nas águas do mar" className="newsletter-media" sizes="100vw" />}
 {!ocean && <h2 className="display">Receba as últimas novidades da RED-e</h2>}
 <form className="newsletter-form" action={STATIC_FORMS_URL} method="post" onSubmit={form.onSubmit}><input type="hidden" name="apiKey" value={STATIC_FORMS_API_KEY} /><input type="hidden" name="formulario" value="Novidades" /><input {...form.honeypotProps} />{ocean && <h2>Fique por dentro das novidades</h2>}<label htmlFor={id}>Email *</label><input id={id} name="email" type="email" required maxLength={254} autoComplete="email" /><label className="consent"><input type="checkbox" name="consent" value="true" required />Sim, quero receber informações sobre as novidades da RED-e</label><button className="submit-button" disabled={form.isSubmitting}>{form.isSubmitting ? 'Enviando...' : ocean ? 'Enviar' : 'ASSINAR'}</button><div aria-live="polite">{form.isSuccess && <p className="success">Cadastro realizado! Obrigado pelo seu interesse na RED-e.</p>}{form.isError && <p className="error">Não foi possível concluir seu cadastro. Verifique o email e tente novamente.</p>}</div></form></section>;
}
