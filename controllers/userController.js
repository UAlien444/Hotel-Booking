// DESC     Find User By Id
// PATH     /api/user
// ACCESS   Private

export const getUser = async (req, res) => {
  try {
    const { role, recentSearched } = req.user;

    res.status(200).json({ success: true, role, recentSearched });
  } catch (err) {
    res.status(400).json({ success: true, error: err });
  }
};

// DESC     Find User By Id
// PATH     /api/user/recent-searched
// ACCESS   Private

export const updateRecentSearched = async (req, res) => {
  try {
    const user = req.user;
    const newCity = req.body.city;

    if (user.recentSearched.length === 3) user.recentSearched.shift();

    user.recentSearched.push(newCity);

    const { recentSearched } = req.user;

    await user.save();

    res
      .status(201)
      .json({ success: true, recentSearched, message: "City Added . . . " });
  } catch (err) {
    res.status(400).json({ error: err, success: false });
  }
};
