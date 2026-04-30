-- Exo 1

SELECT c.name, c.sport, c.capacity, COUNT(r.member_id) AS nombre_inscrits, co.last_name
FROM classes c
JOIN registrations r ON c.id = r.class_id
JOIN coaches co ON c.coach_id = co.id
WHERE r.status = 'confirmed'
GROUP BY c.id, c.name, c.sport, c.capacity, co.first_name
HAVING COUNT(r.member_id) = c.capacity;


-- Exo 2

SELECT m.last_name, m.first_name, 
   GROUP_CONCAT(DISTINCT c.sport ORDER BY c.sport SEPARATOR ', ') AS sports,
   COUNT(DISTINCT c.sport) AS nombre_sports
FROM members m
JOIN registrations r ON m.id = r.member_id
JOIN classes c ON r.class_id = c.id
WHERE r.status = 'confirmed'
GROUP BY m.id, m.last_name, m.first_name
HAVING COUNT(DISTINCT c.sport) >= 2
ORDER BY nombre_sports DESC;

-- Exo 3

SELECT co.last_name,
   SUM(c.price) AS montant_theorique,
   COALESCE(SUM(p.amount), 0) AS montant_recu,
   SUM(c.price) - COALESCE(SUM(p.amount), 0) AS ecarts
FROM coaches co
JOIN classes c ON co.id = c.coach_id
JOIN registrations r ON c.id = r.class_id AND r.status = 'confirmed'
LEFT JOIN payments p ON r.member_id = p.member_id AND r.class_id = p.class_id
GROUP BY co.id, co.last_name
ORDER BY ecarts DESC;