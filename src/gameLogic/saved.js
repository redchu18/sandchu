import examples from "./examples.json";

export let SAVED_ARRAY = examples[1];

export const setSavedArray = (saved) => {
    SAVED_ARRAY = saved;
    console.log(SAVED_ARRAY);
}