"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Category = exports.AnnounceStatus = exports.Role = void 0;
var Role;
(function (Role) {
    Role["USER"] = "user";
    Role["ADMIN"] = "admin";
})(Role || (exports.Role = Role = {}));
var AnnounceStatus;
(function (AnnounceStatus) {
    AnnounceStatus["PENDING"] = "pending";
    AnnounceStatus["APPROVED"] = "approved";
    AnnounceStatus["REJECTED"] = "rejected";
})(AnnounceStatus || (exports.AnnounceStatus = AnnounceStatus = {}));
var Category;
(function (Category) {
    Category["PLOMBERIE"] = "Plomberie";
    Category["ELECTRICITE"] = "Electricit\u00E9";
    Category["PEINTURE"] = "Peinture";
    Category["MACONNERIE"] = "Ma\u00E7onnerie";
    Category["MENAGE"] = "M\u00E9nage";
    Category["BEAUTE"] = "Beaut\u00E9";
    Category["LIVRAISON"] = "Livraison";
    Category["CHARPENTERIE"] = "Charpenterie";
    Category["BABY_SITTING"] = "Baby sitting";
    Category["JARDINAGE"] = "Jardinage";
})(Category || (exports.Category = Category = {}));
//# sourceMappingURL=enums.js.map