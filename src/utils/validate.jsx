const validateInput = (input, schema, setErrors) => {
  const newErrors = {};

  Object.entries(schema).forEach(([field, errorMessage]) => {
    if (field === "item_detail") {
      if (!Array.isArray(input[field]) || input[field].length === 0) {
        newErrors[field] = errorMessage;
      } else {
        // Check if every item has non-empty news_list_name (after stripping tags)
        const htmlStrip = (html) =>
          html.replace(/<[^>]*>/g, "").trim(); // remove tags & trim

        const invalidItems = input[field].some(
          (item) =>
            !item.news_list_name ||
            htmlStrip(item.news_list_name) === ""
        );

        if (invalidItems) {
          newErrors[field] = "ກະລຸນາປ້ອນລາຍລະອຽດຂ່າວ!";
        }
      }
    } else {
      if (!input[field] || input[field].toString().trim() === "") {
        newErrors[field] = errorMessage;
      }
    }
  });

  setErrors(newErrors);
  return Object.keys(newErrors).length === 0;
};

export default validateInput;
