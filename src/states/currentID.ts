import {ref} from "vue";

const currentID = ref<number>(Number(localStorage.getItem('currentID')) || 0)

const setcurrentID = (id: number) => {
    currentID.value = id;
    localStorage.setItem('currentID', String(id));
}

export {
    currentID,
    setcurrentID
}