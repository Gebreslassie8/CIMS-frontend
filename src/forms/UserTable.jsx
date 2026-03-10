import React from "react";
import PropTypes from "prop-types";
import Colors from "../stayles/Colors";

const UserTable = ({ users, onEdit, onDelete, onView }) => {
  return (
    <div
      className="overflow-x-auto shadow-lg rounded-lg border border-gray-200"
      style={{ backgroundColor: Colors.backgroundColor }}
    >
      <table className="min-w-full divide-y divide-gray-200">
        <thead style={{ backgroundColor: Colors.  deepBlue }}>
          <tr>
            {[
              "ID",
              "Full Name",
              "Email",
              "Role",
              "ID Number",
              "Court Affiliation",
              "Contact Number",
              "DOB",
              "Gender",
              "Nationality",
              "Marital Status",
              "Address",
              "Emergency Contact",
              "License",
              "Registration Date",
              "Profile Picture",
              "Actions",
            ].map((header) => (
              <th
                key={header}
                className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider"
                style={{ color: Colors.white }}
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {users && users.length > 0 ? (
            users.map((user, idx) => (
              <tr
                key={user.id}
                style={{
                  backgroundColor: idx % 2 === 0 ? Colors.white : Colors.lightTealShade,
                  color: Colors.smokyGray,
                }}
                className="hover:bg-lightTealShade transition-colors duration-200"
              >
                <td className="px-4 py-2 text-sm">{user.id}</td>
                <td className="px-4 py-2 text-sm">{user.fullName}</td>
                <td className="px-4 py-2 text-sm">{user.email}</td>
                <td className="px-4 py-2 text-sm">{user.role}</td>
                <td className="px-4 py-2 text-sm">{user.idNumber}</td>
                <td className="px-4 py-2 text-sm">{user.courtAffiliation}</td>
                <td className="px-4 py-2 text-sm">{user.contactNumber}</td>
                <td className="px-4 py-2 text-sm">{user.dateOfBirth}</td>
                <td className="px-4 py-2 text-sm">{user.gender}</td>
                <td className="px-4 py-2 text-sm">{user.nationality}</td>
                <td className="px-4 py-2 text-sm">{user.maritalStatus}</td>
                <td className="px-4 py-2 text-sm">
                  {user.address
                    ? `${user.address.streetAddress}, ${user.address.city}, ${user.address.stateProvince}, ${user.address.postalCode}, ${user.address.country}`
                    : "N/A"}
                </td>
                <td className="px-4 py-2 text-sm">
                  {user.emergencyContact
                    ? `${user.emergencyContact.name} (${user.emergencyContact.relationship}) - ${user.emergencyContact.phone}`
                    : "N/A"}
                </td>
                <td className="px-4 py-2 text-sm">{user.professionalLicenseNumber || "N/A"}</td>
                <td className="px-4 py-2 text-sm">{user.dateOfRegistration}</td>
                <td className="px-4 py-2 text-sm">
                  {user.profilePictureUrl ? (
                    <img
                      src={user.profilePictureUrl}
                      alt="Profile"
                      className="w-12 h-12 rounded-full object-cover"
                    />
                  ) : (
                    "N/A"
                  )}
                </td>
                <td className="px-4 py-2 text-sm flex gap-2">
                  <button
                    onClick={() => onView(user)}
                    style={{ backgroundColor: Colors.deepBlue }}
                    className="text-white px-3 py-1 rounded hover:opacity-90 text-xs transition duration-200"
                  >
                    View
                  </button>
                  <button
                    onClick={() => onEdit(user)}
                    style={{ backgroundColor: Colors.skyTeal }}
                    className="text-white px-3 py-1 rounded hover:opacity-90 text-xs transition duration-200"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => onDelete(user.id)}
                    style={{ backgroundColor: Colors.red }}
                    className="text-white px-3 py-1 rounded hover:opacity-90 text-xs transition duration-200"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                className="px-4 py-4 text-center text-gray-500"
                colSpan="17"
              >
                No users available.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

UserTable.propTypes = {
  users: PropTypes.array.isRequired,
  onEdit: PropTypes.func,
  onDelete: PropTypes.func,
  onView: PropTypes.func,
};

export default UserTable;
