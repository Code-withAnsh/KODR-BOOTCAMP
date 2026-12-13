async function getMenu(req, res) {
console.time("getMenu:restaurant")
  const restaurant = await Restaurant.findById(req.params.id);
  if (!restaurant) {
    return res.status(404).json({ message: "Restaurant not found" });
  }
console.timeEnd("getMenu:restaurant");
