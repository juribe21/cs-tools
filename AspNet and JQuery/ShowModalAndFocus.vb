Protected Sub ViewNotesButton_Click(sender As Object, e As EventArgs)

    updModalOrderNotesView.Update()

    ' *** Show modal script ***
    'ScriptManager.RegisterStartupScript(Me, Me.GetType(), "ShowModalScript", "$('#modalOrderNotes').modal('show');", True)

    ' *** Show modal and focus on the text box inside the modal ***
    Dim script As String = $"$('#modalOrderNotes').one('shown.bs.modal', function () {{ $('#{txtCommentsModal.ClientID}').focus(); }}).modal('show');"
    ScriptManager.RegisterStartupScript(Me, Me.GetType(), "ShowModalAndFocus", script, True)

End Sub