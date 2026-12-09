 *** Process to create a Modal Window in ASP.NET Web Forms using UpdatePanel and ScriptManager ***
 
 'Add this line to the top of your page to enable the use of UpdatePanel and ScriptManager controls'
 <asp:ScriptManager runat="server"></asp:ScriptManager>

 -*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*--*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-

<asp:TableCell>
    &nbsp;
</asp:TableCell>
<asp:TableCell>
    <asp:Button ID="btnOrderNotes" Width="140" OnClick="btnOrderNotes_Click" Text="Add Note to Order" CssClass="ButtonText" runat="server" />
</asp:TableCell>
<asp:TableCell>
    &nbsp;
</asp:TableCell>

-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*--*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-

    Protected Sub btnOrderNotes_Click(sender As Object, e As EventArgs)
        'txtCommentsModal.Attributes.Add("onkeypress", "return tbLimit();")
        'txtCommentsModal.Attributes.Add("onkeyup", "return tbCount(" + Label1.ClientID + ");")
        'txtCommentsModal.Attributes.Add("oninvalid", "setCustomValidity(' ')")
        'txtCommentsModal.Attributes.Add("maxLength", "255")

        lblRxNumberModal.Text = OrderTrackingID
        lblCustomerJobModal.Text = HiddenCustomerJobModal.Value
        lblSapCustomerIDModal.Text = HiddenSapCustomerIDModal.Value
        lblCustomerNameModal.Text = HiddenSapCustomerIDModal.Value + " - " + HiddenCustomerNameModal.Value
        lblCustomerPOModal.Text = HiddenCustomerPOModal.Value
        lblLMSReferenceModal.Text = HiddenLMSReferenceModal.Value
        lblEstimatedShipModal.Text = (HiddenEstimatedShiModal.Value.Replace("9:00:00 AM", "")).Replace("1:00:00 PM", "")


        lblHeaderModal.Text = "Add Note To Order"

        txtCommentsModal.Text = ""
        lblMessageModal2.Text = ""

        Dim inSapFlag As String = ""
        Dim MsgUSP As String = ""

        Dim SqlConn As New System.Data.SqlClient.SqlConnection(System.Configuration.ConfigurationManager.ConnectionStrings("RxPortal").ConnectionString)
        Dim SqlCmd As System.Data.SqlClient.SqlCommand = New System.Data.SqlClient.SqlCommand()
        Dim QueryString As String

        QueryString = "EXEC [dbo].[usp_RxEdit_Validate_ChangeStatus] '" & OrderTrackingID & "' "
        SqlConn.Open()
        SqlCmd = New System.Data.SqlClient.SqlCommand(QueryString, SqlConn)

        Dim SqlReader As System.Data.SqlClient.SqlDataReader = SqlCmd.ExecuteReader()

        Try

            While SqlReader.Read()
                inSapFlag = SqlReader("Flag")
                MsgUSP = SqlReader("Msg")

            End While

        Finally
            '*** Always Call Close When Done Reading ***
            SqlReader.Close()
            SqlCmd.Connection.Close()

        End Try

        If inSapFlag = "Y" Then

            Dim StrLoop As Integer = 0
            Dim totalItems As Integer = rdbCallStackCommentModal.Items.Count()

            While StrLoop < totalItems

                If rdbCallStackCommentModal.Items(StrLoop).Value = "LCS" Then

                    rdbCallStackCommentModal.Items(StrLoop).Enabled = True
                    rdbCallStackCommentModal.Items(StrLoop).Selected = True

                Else
                    rdbCallStackCommentModal.Items(StrLoop).Enabled = False
                    rdbCallStackCommentModal.Items(StrLoop).Selected = False

                End If

                StrLoop = StrLoop + 1

            End While

            rowOrderNotesModalErrorTop.Visible = True
            rowOrderNotesModalErrorBottom.Visible = True
            lblMessageOrderNotesModalError.Text = MsgUSP

        End If

        ''chkCallStackCommentModal.Checked = False

        updModalOrderNotes.Update()
        ClientScript.RegisterStartupScript(Me.[GetType](), "Pop", "openModalOrderNotes();", True)
        'Referencia: LabQualityPendingEVALaspx - This open the modal window directly No need to use the function openModalOrderNotes() in the script tag'
        ScriptManager.RegisterClientScriptBlock(Me, Me.GetType(), "none", "<script>$('#modalOrderNotes').modal('hide');</script>", False)

    End Sub


    -*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*--*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-
'Function called from the code behind to open the modal window for order notes'
function openModalOrderNotes() {
    $('[id*=modalOrderNotes]').modal('show');
}


-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*--*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-

<!-- /.modalOrderNotes -->
 <div class="modal fade" id="modalOrderNotes">
     <div class="modal-dialog">
         <asp:UpdatePanel ID="updModalOrderNotes" runat="server" UpdateMode="Conditional">
             <ContentTemplate>
                 <asp:Panel ID="PnlAcceptOrder" runat="server" DefaultButton="btnCancelOrder">

                     <asp:HiddenField runat="server" ID="HiddenRxNumberModal" />
                     <asp:HiddenField runat="server" ID="HiddenCustomerPOModal" />
                     <asp:HiddenField runat="server" ID="HiddenSapCustomerIDModal" />
                     <asp:HiddenField runat="server" ID="HiddenCustomerNameModal" />
                     <asp:HiddenField runat="server" ID="HiddenCustomerJobModal" />
                     <asp:HiddenField runat="server" ID="HiddenLMSReferenceModal" />
                     <asp:HiddenField runat="server" ID="HiddenEstimatedShiModal" />

                     <div class="modal-content">
                         <div class="modal-headerV3">
                             <asp:Table runat="server" HorizontalAlign="Center" Height="30px">
                                 <asp:TableRow>
                                     <asp:TableCell>
                                         <asp:Label runat="server" ID="lblHeaderModal"></asp:Label>
                                     </asp:TableCell>
                                 </asp:TableRow>
                             </asp:Table>
                         </div>
                         <div>
                             <asp:Table runat="server" HorizontalAlign="Center" Height="30px">
                                 <asp:TableRow>
                                     <asp:TableCell>
                                         <asp:Label runat="server" ID="lblCustomerNameModal" CssClass="HeaderSub2"></asp:Label>
                                     </asp:TableCell>
                                 </asp:TableRow>
                             </asp:Table>
                         </div>
                         <div class="modal-headerV2">
                             <asp:Table runat="server" HorizontalAlign="Center">
                                 <asp:TableRow>
                                     <asp:TableCell HorizontalAlign="Right" CssClass="SubTittle">
                                         Rx Order:
                                     </asp:TableCell>
                                     <asp:TableCell HorizontalAlign="Left">
                                         <asp:Label runat="server" ID="lblRxNumberModal"></asp:Label>
                                     </asp:TableCell>
                                     <asp:TableCell>
                                         &nbsp;
                                         &nbsp;
                                         &nbsp;
                                         &nbsp;
                                         &nbsp;
                                         &nbsp;
                                         &nbsp;
                                         &nbsp;
                                     </asp:TableCell>
                                     <asp:TableCell HorizontalAlign="Right" CssClass="SubTittle">
                                         Customer PO:
                                     </asp:TableCell>
                                     <asp:TableCell HorizontalAlign="Left">
                                         <asp:Label runat="server" ID="lblCustomerPOModal"></asp:Label>
                                     </asp:TableCell>
                                 </asp:TableRow>
                                 <asp:TableRow>
                                     <asp:TableCell HorizontalAlign="Right" CssClass="SubTittle">
                                             Account ID:
                                     </asp:TableCell>
                                     <asp:TableCell HorizontalAlign="Left">
                                         <asp:Label runat="server" ID="lblSapCustomerIDModal"></asp:Label>
                                     </asp:TableCell>
                                     <asp:TableCell>
                                         &nbsp;
                                         &nbsp;
                                         &nbsp;
                                         &nbsp;
                                         &nbsp;
                                         &nbsp;
                                         &nbsp;
                                         &nbsp;
                                     </asp:TableCell>
                                     <asp:TableCell HorizontalAlign="Right" CssClass="SubTittle">
                                             Customer Job:
                                     </asp:TableCell>
                                     <asp:TableCell HorizontalAlign="Left">
                                         <asp:Label runat="server" ID="lblCustomerJobModal"></asp:Label>
                                     </asp:TableCell>
                                 </asp:TableRow>
                                 <asp:TableRow>
                                     <asp:TableCell HorizontalAlign="Right" CssClass="SubTittle">
                                             Estimated Ship:
                                     </asp:TableCell>
                                     <asp:TableCell HorizontalAlign="Left">
                                         <asp:Label runat="server" ID="lblEstimatedShipModal"></asp:Label>
                                     </asp:TableCell>
                                     <asp:TableCell>
                                         &nbsp;
                                         &nbsp;
                                         &nbsp;
                                         &nbsp;
                                         &nbsp;
                                         &nbsp;
                                         &nbsp;
                                         &nbsp;
                                     </asp:TableCell>
                                     <asp:TableCell HorizontalAlign="Right" CssClass="SubTittle">
                                             LMS Reference:
                                     </asp:TableCell>
                                     <asp:TableCell HorizontalAlign="Left">
                                         <asp:Label runat="server" ID="lblLMSReferenceModal"></asp:Label>
                                     </asp:TableCell>
                                 </asp:TableRow>
                                 <asp:TableRow>
                                     <asp:TableCell ColumnSpan="3">
                                         <asp:Label runat="server" ID="lblMessageModal" CssClass="Text6"></asp:Label>
                                     </asp:TableCell>
                                 </asp:TableRow>

                                 <%--<asp:TableRow>
                                    <asp:TableCell>
                                         <asp:Image runat="server" ID="imgWarning" ImageUrl="~/Images/dialog-warning1.png" />
                                     </asp:TableCell>
                                     <asp:TableCell>
                                         <h4 class="modal-title">
                                             
                                         </h4>
                                     </asp:TableCell>
                                 </asp:TableRow>--%>
                             </asp:Table>
                         </div>
                         <div class="modal-body">
                             <asp:Table runat="server" Width="90%" CellPadding="0" CellSpacing="0" HorizontalAlign="Center">
                                 <asp:TableRow>
                                     <asp:TableCell ColumnSpan="3">
                                         &nbsp;
                                     </asp:TableCell>
                                 </asp:TableRow>
                                 <asp:TableRow>
                                     <asp:TableCell ColumnSpan="3" HorizontalAlign="Center">
                                         <asp:TextBox runat="server" ID="txtCommentsModal" Width="500px" Height="150px" TextMode="MultiLine" CssClass="noResize" MaxLength="500"></asp:TextBox>
                                     </asp:TableCell>
                                 </asp:TableRow>
                                 <asp:TableRow>
                                     <asp:TableCell ColumnSpan="3" HorizontalAlign="Right">
                                         <asp:Label ID="lblMaxModal" runat="server" Text="255 / "></asp:Label>
                                         <asp:Label ID="lblCounterModal" runat="server" Text="255"></asp:Label>
                                     </asp:TableCell>
                                 </asp:TableRow>
                                 <asp:TableRow runat="server" ID="rowOrderNotesModalErrorTop" Visible="false">
                                     <asp:TableCell ColumnSpan="3">
                                         &nbsp
                                     </asp:TableCell>
                                 </asp:TableRow>
                                 <asp:TableRow>
                                     <asp:TableCell ColumnSpan="3">
                                         <asp:Label runat="server" ID="lblMessageOrderNotesModalError" CssClass="Text6" ForeColor="Red"></asp:Label>
                                     </asp:TableCell>
                                 </asp:TableRow>
                                 <asp:TableRow runat="server" ID="rowOrderNotesModalErrorBottom" Visible="false">
                                     <asp:TableCell ColumnSpan="3">
                                         &nbsp
                                     </asp:TableCell>
                                 </asp:TableRow>
                                 <asp:TableRow>
                                     <asp:TableCell ColumnSpan="3">
                                         <%--<asp:CheckBox runat="server" ID="chkCallStackCommentModal" Text="Send Order To Call Stack" CssClass="HeaderSub2"/>--%>
                                         <asp:RadioButtonList runat="server" ID="rdbCallStackCommentModal" CssClass="HeaderSub2">
                                             <asp:ListItem Text="Leave Order In Current Status" Value="LCS" Selected="True"></asp:ListItem>
                                             <asp:ListItem Text="Send Order To Call Stack" Value="SCS"></asp:ListItem>
                                             <asp:ListItem Text="Send Order To Waiting On Customer" Value="WOC"></asp:ListItem>
                                             <asp:ListItem Text="Send Order To LMS for Review" Value="LMS"></asp:ListItem>
                                             <asp:ListItem Text="Send Order To Remake Review Queue" Value="REM"></asp:ListItem>
                                             <asp:ListItem Text="Send Order Back To Lab (OERTRN)" Value="OER"></asp:ListItem>
                                         </asp:RadioButtonList>
                                     </asp:TableCell>
                                 </asp:TableRow>
                                 <asp:TableRow>
                                     <asp:TableCell ColumnSpan="3">
                                         &nbsp;
                                     </asp:TableCell>
                                 </asp:TableRow>
                                 <asp:TableRow>
                                     <asp:TableCell ColumnSpan="2" HorizontalAlign="Center">
                                         <asp:Label runat="server" ID="lblMessageModal2" CssClass="Text6"></asp:Label>
                                     </asp:TableCell>
                                 </asp:TableRow>
                                 <asp:TableRow>
                                     <asp:TableCell ColumnSpan="3">
                                         &nbsp
                                     </asp:TableCell>
                                 </asp:TableRow>
                             </asp:Table>
                         </div>
                         <div class="modal-footer">
                             <asp:Button runat="server" ID="btnCancelOrder" CssClass="ButtonText" Text="Cancel" OnClick="btnCloseModalOrderNotes_Click" Width="140px" BorderWidth="1px" />
                             <asp:Button runat="server" ID="btnAcceptOrder" CssClass="ButtonText" Text="Add Note" OnClick="btnAcceptOrder_Click" Width="140px" BorderWidth="1px" />
                         </div>
                     </div>
                 </asp:Panel>
             </ContentTemplate>
         </asp:UpdatePanel>
         <!-- /.modal-content -->
     </div>
     <!-- /.modal-dialog -->
 </div>
 <!-- /.modalOrderNotes -->