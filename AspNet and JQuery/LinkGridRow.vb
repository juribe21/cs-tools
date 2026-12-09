 Protected Sub LinkGridRow(ByVal sender As Object, ByVal e As System.Web.UI.WebControls.GridViewRowEventArgs)

    If (e.Row.RowType = DataControlRowType.DataRow) Then

        ' LOCAL HOST
        Dim url As String = "location.href = 'http://' +  window.location.hostname + ':61799' + '/Quality/Remake/LabQualityPendingEVAL.aspx?OrderID="
        e.Row.Attributes("onclick") = url & e.Row.Cells(0).Text & "' ;"

        ' LIVE SERVER
        '''e.Row.Attributes("onclick") = "location.href = 'http://' +  window.location.hostname:61799 + '/Quality/Remake/LabQualityPendingEVAL.aspx?OrderID=" & e.Row.Cells(0).Text & "' ;"
    End If
End Sub