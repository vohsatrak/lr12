import { defineStore } from 'pinia'
import { ref, reactive } from 'vue'

export const useMainStore = defineStore('main', () => {
  // данные для API
  const apiData = ref(null)

  // данные для формы
  const formData = reactive({
    firstName: '',
    lastName: '',
    email: ''
  })
  const submissionResult = ref(null)

  // загрузка данных с сервера
  const fetchApiData = async () => {
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/users')
      apiData.value = await response.json()
    } catch (error) {
      console.error('Ошибка при загрузке:', error)
    } finally {
    }
  }

  // отправка формы
  const submitForm = async () => {
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        body: JSON.stringify({
          title: formData.firstName,
          body: formData.lastName,
          userId: 1,
          email: formData.email
        }),
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      })
      submissionResult.value = await response.json()
      alert('Форма успешно отправлена!')
      // очистка формы
      formData.firstName = ''
      formData.lastName = ''
      formData.email = ''
    } catch (error) {
      console.error('Ошибка отправки:', error)
    }
  }

  return { apiData, fetchApiData, formData, submissionResult, submitForm }
})