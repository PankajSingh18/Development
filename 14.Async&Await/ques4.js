(function abc() {
  return Promise.resolve("hello").then((data) => {
    console.log(data);
  });
})();
