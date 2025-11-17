const router = require('express').Router();
let Post = require('../models/post.model');
const auth = require('../middleware/auth');

// Get all posts
router.route('/').get((req, res) => {
  Post.find()
    .then(posts => res.json(posts))
    .catch(err => res.status(400).json('Error: ' + err));
});

// Add new post
router.route('/add').post(auth, (req, res) => {
  const { title, content, tags } = req.body;
  const author = req.user.id;

  const newPost = new Post({
    title,
    content,
    author,
    tags,
  });

  newPost.save()
    .then(() => res.json('Post added!'))
    .catch(err => res.status(400).json('Error: ' + err));
});

// Get post by id
router.route('/:id').get((req, res) => {
  Post.findById(req.params.id)
    .then(post => res.json(post))
    .catch(err => res.status(400).json('Error: ' + err));
});

// Delete post
router.route('/:id').delete(auth, (req, res) => {
  Post.findByIdAndDelete(req.params.id)
    .then(() => res.json('Post deleted.'))
    .catch(err => res.status(400).json('Error: ' + err));
});

// Update post
router.route('/update/:id').post(auth, (req, res) => {
  Post.findById(req.params.id)
    .then(post => {
      post.title = req.body.title;
      post.content = req.body.content;
      post.tags = req.body.tags;

      post.save()
        .then(() => res.json('Post updated!'))
        .catch(err => res.status(400).json('Error: ' + err));
    })
    .catch(err => res.status(400).json('Error: ' + err));
});

module.exports = router;
