<<<<<<< HEAD
<template>
  <div ref="comments"></div>
</template>

<script>
export default {
  mounted() {
    const script = document.createElement('script')
    script.src = 'https://utteranc.es/client.js'
    script.async = true
    script.setAttribute('repo', 'RodolfoCuevasJimenez/Proyecto3_Arquitectura')
    script.setAttribute('issue-term', 'pathname')
    script.setAttribute('label', 'comments')
    script.setAttribute('theme', 'github-light')
    script.setAttribute('crossorigin', 'anonymous')
    this.$refs.comments.appendChild(script)
  }
}
</script>
=======
<template>
  <div ref="comments"></div>
</template>

<script>
export default {
  mounted() {
    const script = document.createElement('script')
    script.src = 'https://utteranc.es/client.js'
    script.async = true
    script.setAttribute('repo', 'RodolfoCuevasJimenez/Proyecto3_Arquitectura')
    script.setAttribute('issue-term', 'pathname')
    script.setAttribute('label', 'comments')
    script.setAttribute('theme', 'github-light')
    script.setAttribute('crossorigin', 'anonymous')
    this.$refs.comments.appendChild(script)
  }
}
</script>
>>>>>>> d52016aa3686dd81cb2826d0603659c9a89fea3d
