-- Production
-- Enterprise Admin
-- Administrator

Update SecurityUser 
	Set PrimaryRole = 'Production' 
Where DisplayName Like '%Jorge Uribe%' AND UserID IN (11103, 11157) -- CZNET/a1l_vijuribe

Select * From SecurityUser Where DisplayName LIKE '%Jorge Uribe%'
AND UserID IN (11103, 11157)


Select Distinct PrimaryRole From SecurityUser

Update SecurityUser Set PrimaryRole = 'Enterprise Admin' Where DisplayName Like '%Jorge Uribe%' AND UserID IN (11103) -- CZNET/vijuribe
Update SecurityUser Set PrimaryRole = 'Production' Where DisplayName LIKE '%Jorge Uribe%' AND UserID IN (11157) -- CZNET/a1l_vijuribe


