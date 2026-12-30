function errorHandler(err, req, res, next){
  const statu = err.status || 500
    res.status(statu).json({ message: err.message })
}

module.exports = errorHandler
