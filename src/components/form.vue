<template>
    <form @:submit="submitHandler">
        <input type="Email" placeholder="Enter your Email">
        <input type="text" placeholder="Enter your Password">
        <button type="submit">Submit</button>

    </form>
</template>

<script setup>
const submitHandler = (event) => {
  event.preventDefault();
  console.log("Form submitted");
}
</script>