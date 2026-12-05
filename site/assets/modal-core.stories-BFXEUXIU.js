import{j as o,r}from"./iframe-xI1j1b_o.js";/* empty css                      */import{B as v}from"./button-gR5NpjCN.js";import{I as x}from"./input-CR-0T2XN.js";import{M as h}from"./modal-core-BpkmaNjl.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-D77Wndzu.js";import"./useRender-Cy_roN-4.js";import"./useRenderElement-CGWbO3nQ.js";import"./Indicator-zjvEVUML.js";import"./cn-a2cGjBH1.js";import"./Button-B45jDJ-7.js";import"./useButton-BR1NpAqu.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect--llidEPv.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-YX282nRj.js";import"./createLucideIcon-ChcMI6cU.js";import"./field-presentation-DiGZFXDO.js";/* empty css                    */import"./composed-surface-9_w3QhS9.js";import"./dialog-DCZPdV4s.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-CoUIlGIL.js";import"./overlay-events-CyiZ2Vt-.js";import"./as-child-button-B5utjE5g.js";import"./AlertDialogTrigger-7IwIJhtu.js";import"./DialogTrigger-Dg2uHStL.js";import"./useOpenInteractionType-fw1fbTgQ.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-CCt-75gP.js";import"./useOnMount-CJnAtO0A.js";import"./useAnimationFrame-Dgu5lIiX.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-B0BLWKip.js";import"./index-DClYGCIA.js";import"./index-q7ieZRKB.js";import"./reason-parts-Bf5OmBST.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-CKlxDZio.js";import"./with-selector-Cj9_bQIR.js";import"./useValueAsRef-DPDjY2EL.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-B1draC7u.js";import"./useOpenChangeComplete-GVXJCAxk.js";import"./useTransitionStatus-DCWLHRB3.js";import"./useValueChanged-Dvob7QDw.js";import"./store-B7AVgYML.js";import"./useBaseUiId-DNZWnl3d.js";import"./composite-DrRmP47D.js";import"./inertValue-yuipz2q_.js";import"./usePopupHandleStore-D7MSgakH.js";import"./DialogRoot-WNS_rvuN.js";import"./x-BN_mLjjc.js";import"./popover-CVkaTcu2.js";import"./overlay-anchored-BtpiW7I6.js";import"./numeric-defaults-DiayYBSE.js";import"./TooltipProvider-CJEiepcZ.js";import"./safePolygon-D8GrujP_.js";import"./useFocus-Cwm70KZl.js";import"./FloatingPortalLite-CuTl7IFO.js";import"./usePositioner-BCYZlM-V.js";import"./DirectionContext-CWXZ22ls.js";import"./PopoverPopup-BZ9rJQri.js";import"./useTriggerFocusGuards-9cV1jxLb.js";import"./useTriggerSwitchTransition-Vlp59E0l.js";import"./useAnchoredPopupScrollLock-4skJWKR2.js";import"./ToolbarRootContext-BSztz7fr.js";import"./PreviewCardPopup-U8b3ITxq.js";import"./use-group-length-O4TXhUCS.js";import"./useTranslation-1H2542FT.js";const{expect:u,fn:f,userEvent:i,within:m}=__STORYBOOK_MODULE_TEST__;function w(e){const[l,t]=r.useState(e.open),[a,y]=r.useState("Product notes"),[g,b]=r.useState(""),s=r.useId();return r.useEffect(()=>t(e.open),[e.open]),o.jsxs("div",{className:"pf-story-grid",children:[o.jsx(v,{onClick:()=>t(!0),children:"Open form modal"}),o.jsx("output",{"aria-live":"polite",children:g}),o.jsx(h,{...e,open:l,formName:s,onOpenChange:n=>{t(n),e.onOpenChange(n)},onCancel:()=>{t(!1),e.onCancel()},children:o.jsx("form",{id:`form_${s}`,onSubmit:n=>{n.preventDefault(),b(`Saved locally: ${a}`),t(!1)},children:o.jsxs("label",{htmlFor:`${s}-name`,className:"pf-story-modal-core-choices",children:["Name",o.jsx(x,{id:`${s}-name`,value:a,onChange:n=>y(n.target.value),required:!0})]})})})]})}const qe={title:"Patterns/Form Modal",component:h,tags:["autodocs"],args:{open:!1,title:"Edit details",confirmLabel:"Save",cancelLabel:"Cancel",onOpenChange:f(),onCancel:f(),onConfirm:f(),children:null},argTypes:{open:{control:"boolean"},title:{control:"text"},confirmLabel:{control:"text"},cancelLabel:{control:"text"},children:{control:!1},formName:{control:!1},onOpenChange:{control:!1},onCancel:{control:!1},onConfirm:{control:!1,description:"Declared by the current type but not invoked by Modal. Confirm submits the external form named form_${formName}; use its onSubmit."}},parameters:{docs:{description:{component:"For the actual Product/Project duplicate modals and the create/edit sheets, open [Application form flows](?path=/docs/patterns-forms-application-form-flows--docs). This page documents the reusable shell contract. Actual proxy Modal: controlled open/onOpenChange, title, footer labels, children and external formName. The footer confirms through native form submission to id form_${formName}; the host form owns onSubmit, validation and persistence. Although onConfirm is currently required by its type, the implementation does not invoke it. This fixture deliberately demonstrates the real form contract and never fakes that callback. Cancel invokes onCancel; the host closes it. The local form saves to visible text only. This is distinct from DialogCore confirmation and does not add an unsaved-draft policy."}}},render:e=>o.jsx(w,{...e})},p={},c={args:{open:!0},parameters:{docs:{story:{inline:!1,height:480}}}},d={play:async({canvasElement:e,args:l})=>{const t=m(e);await i.click(t.getByRole("button",{name:"Open form modal"}));const a=m(await m(document.body).findByRole("dialog",{name:"Edit details"}));await i.clear(a.getByRole("textbox",{name:"Name"})),await i.type(a.getByRole("textbox",{name:"Name"}),"Updated title"),await i.click(a.getByRole("button",{name:"Save"})),await u(t.getByText("Saved locally: Updated title")).toBeVisible(),await u(l.onConfirm).not.toHaveBeenCalled(),await i.click(t.getByRole("button",{name:"Open form modal"})),await i.click(m(await m(document.body).findByRole("dialog",{name:"Edit details"})).getByRole("button",{name:"Cancel"})),await u(l.onCancel).toHaveBeenCalled()}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    open: true
  },
  parameters: {
    docs: {
      story: {
        inline: false,
        height: 480
      }
    }
  }
}`,...c.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", {
      name: "Open form modal"
    }));
    const dialog = within(await within(document.body).findByRole("dialog", {
      name: "Edit details"
    }));
    await userEvent.clear(dialog.getByRole("textbox", {
      name: "Name"
    }));
    await userEvent.type(dialog.getByRole("textbox", {
      name: "Name"
    }), "Updated title");
    await userEvent.click(dialog.getByRole("button", {
      name: "Save"
    }));
    await expect(canvas.getByText("Saved locally: Updated title")).toBeVisible();
    await expect(args.onConfirm).not.toHaveBeenCalled();
    await userEvent.click(canvas.getByRole("button", {
      name: "Open form modal"
    }));
    await userEvent.click(within(await within(document.body).findByRole("dialog", {
      name: "Edit details"
    })).getByRole("button", {
      name: "Cancel"
    }));
    await expect(args.onCancel).toHaveBeenCalled();
  }
}`,...d.parameters?.docs?.source}}};const Ke=["Playground","InitiallyOpen","SubmitAndCancel"];export{c as InitiallyOpen,p as Playground,d as SubmitAndCancel,Ke as __namedExportsOrder,qe as default};
