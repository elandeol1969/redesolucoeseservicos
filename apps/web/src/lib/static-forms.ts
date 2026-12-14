export const STATIC_FORMS_URL = 'https://api.staticforms.dev/submit';
export const STATIC_FORMS_API_KEY = 'bc27943d-ed07-4441-86f0-88bfc9b41a0c';

export async function submitToStaticForms(data: FormData) {
 const response = await fetch(STATIC_FORMS_URL, { method: 'POST', body: data });
 if (!response.ok) throw new Error(`Static Forms respondeu com status ${response.status}`);
}
