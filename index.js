const tam = require('express');
const app = tam();
app.use(tam.json());
app.get('/', function(req, res) {
    res.send('Hello Express');
});
app.get('/about', function(req, res) {
    res.send('Hello Express 1');
});
app.post('/user', (req, res) => {
    res.send('POST user');
});
app.put('/users', (req, res) => {
    const data = req.body;

    res.json({
        message: 'Cập nhật user thành công',
        data: data
    });
});
app.get('/aboutffffff', function(req, res) {
    res.send('Hello Express 1');
});
app.listen(3000, function(){
    console.log('Server running on port 3000');
});

