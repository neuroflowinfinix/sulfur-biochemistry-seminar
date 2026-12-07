export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/health') {
      return Response.json({
        ok: true,
        seminar: 'Sulfur Biochemistry (Element 16)',
        presenter: 'Ujjwal V.V.',
        rollNo: '26025',
        course: 'First Year MBBS',
      });
    }
    return env.ASSETS.fetch(request);
  },
};
