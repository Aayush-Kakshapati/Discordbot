// verify user for commands

function hasPermission(
  interaction,
  allowedRoles = [],
  requiredPermissions = []
) {
  const member = interaction.member;

  if (!member) return false;

  if (allowedRoles.length > 0) {
    const hasRole = allowedRoles.some((role) => member.roles.cache.has(role));
    if (!hasRole) return false;
  }

  // Permission check
  if (requiredPermissions.length > 0) {
    if (!member.permissions.has(requiredPermissions)) return false;
  }

  return true;
}

module.exports = { hasPermission };
