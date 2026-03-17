const Author = require('../../model/author.model')

module.exports = class AuthorAuthService {
    async register(body) {
        try {
            return await Author.create(body);
        } catch (err) {
            console.log("Something went wrong");
            console.log("Error : ", err);
        }
    }

    async fetchSingle(data) {
        try {
            return await Author.findOne(data);
        } catch (err) {
            console.log("Something went wrong");
            console.log("Error : ", err);
        }
    }
}