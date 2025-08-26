using Microsoft.AspNetCore.Mvc;

[HttpGet("search-users")]
public async Task<IActionResult> SearchUsers(
    string? role,
    string? fullName,
    DateTime? startDate,
    DateTime? endDate,
    int page = 1,
    int pageSize = 10)
{
    var query = db.Users.AsQueryable();

    // Фільтр по ролі
    if (!string.IsNullOrEmpty(role))
    {
        var usersInRole = await (from user in db.Users
                                 join userRole in db.UserRoles on user.Id equals userRole.UserId
                                 join r in db.Roles on userRole.RoleId equals r.Id
                                 where r.Name == role
                                 select user.Id).ToListAsync();

        query = query.Where(u => usersInRole.Contains(u.Id));
    }

    // Фільтр по ПІБ
    if (!string.IsNullOrEmpty(fullName))
    {
        query = query.Where(u => u.UserName.Contains(fullName));
    }

    if (startDate.HasValue)
        query = query.Where(u => u.CreatedAt >= startDate.Value);

    if (endDate.HasValue)
        query = query.Where(u => u.CreatedAt <= endDate.Value);

    var totalCount = await query.CountAsync();

    var users = await query
        .OrderBy(u => u.UserName)
        .Skip((page - 1) * pageSize)
        .Take(pageSize)
        .Select(u => new
        {
            u.Id,
            u.UserName,
            u.Email,
            u.PhoneNumber,
            u.CreatedAt
        })
        .ToListAsync();

    return Ok(new
    {
        totalCount,
        page,
        pageSize,
        users
    });
}
