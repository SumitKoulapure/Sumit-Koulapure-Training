const jwt = require('jsonwebtoken');

exports.protect = (req, res, next) => {
  try {
    let token =
      req.headers['authorization'] ||
      req.headers['x-auth-token'] ||
      req.headers['auth-token'] ||
      req.headers['x-access-token'];

    if (token && typeof token === 'string' && token.toLowerCase().startsWith('bearer ')) {
      token = token.slice(7);
    }

    if (!token) {
      return res.status(401).json({ message: 'No token provided' });
    }

    const secret = process.env.JWT_SECRET || 'secret';
    const decoded = jwt.verify(token, secret);

    const userPayload = decoded?.user || decoded;
    const userId = userPayload?._id || userPayload?.id || userPayload?.userId || userPayload?.sub || userPayload;

    if (!userId) {
      return res.status(401).json({ message: 'Invalid token payload' });
    }

    req.user = typeof userPayload === 'object' ? { ...userPayload, _id: userPayload._id || userId } : { _id: userId };
    return next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid token' });
  }
};

exports.authorize = (...roles) => {
  return (req, res, next) => {
    try {
      const role = req.user?.role || req.user?.roles || req.user?.claims?.role;
      if (!role) {
        return res.status(403).json({ message: 'Forbidden' });
      }
      const hasRole = Array.isArray(role)
        ? role.some(r => roles.includes(r))
        : roles.includes(role);
      if (!hasRole) {
        return res.status(403).json({ message: 'Forbidden' });
      }
      return next();
    } catch (e) {
      return res.status(403).json({ message: 'Forbidden' });
    }
  };
};
