const input = document.getElementById('input')
const addBtn = document.getElementById('addBtn')
const list = document.getElementById('list')

addBtn.addEventListener('click', () => {
    const text = input.value.trim()

    if(text !== ""){
        // Создаем элемент списка
        const li = document.createElement('li')
        li.textContent = text

        // Кнопка Удалить
        const del = document.createElement('span')
        del.textContent = "😎"
        del.className = 'delete`'
        del.addEventListener('click', () => {
            li.remove()
        })
        li.appendChild(del)
        list.appendChild(li)
        input.value = "" //очищаем поле
    }
})