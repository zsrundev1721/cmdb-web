let base_url = process.env.API_BASE_URL
if (!base_url) {
  base_url = window.location.protocol + "//" + window.location.host + "/api/v1/"
}
export default {
  base_url: base_url
}
