import{j as o,r}from"./iframe-DB1jACKI.js";/* empty css                      */import{B as v}from"./button-C-6csnwt.js";import{I as x}from"./input-tQkvHgqM.js";import{M as h}from"./modal-core-D3HE6Phc.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-DdlWe0cK.js";import"./useRender-GUUkZQ3s.js";import"./useRenderElement-DV94N1za.js";import"./Indicator-B27i-g5H.js";import"./cn-a2cGjBH1.js";import"./Button-3RtCF4GW.js";import"./useButton-C2xU1xaP.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BIdXnrGE.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-Oj-lvnsK.js";import"./createLucideIcon-BELevFOz.js";import"./field-presentation-CEG-EXjd.js";/* empty css                    */import"./composed-surface-C6fwUzuD.js";import"./dialog-CnIGj0oJ.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-DdGXg-3n.js";import"./overlay-events-UTKjizEs.js";import"./as-child-button-BxNWjRBz.js";import"./AlertDialogTrigger-Dk0Jtft6.js";import"./DialogTrigger-D2ZlI6Vt.js";import"./useOpenInteractionType-B7wjIgOy.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-DjbdSKQy.js";import"./useOnMount-DIdLK7j7.js";import"./useAnimationFrame-B6p2IlV2.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-DTIa0gq2.js";import"./index-CF6P66qM.js";import"./index-DLJds-SL.js";import"./reason-parts-BbrdaB8F.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-DgYh1FnP.js";import"./with-selector-1JxoSEai.js";import"./useValueAsRef-D4Drpnuv.js";import"./FloatingRootStore--LUGtixD.js";import"./useOpenChangeComplete-DBrFdafb.js";import"./useTransitionStatus-6_pzLKnk.js";import"./useValueChanged-BT2uoDCM.js";import"./store-Ba86JWYk.js";import"./useBaseUiId-BW76iwe0.js";import"./composite-DrRmP47D.js";import"./inertValue-CgeSZgmF.js";import"./usePopupHandleStore-CtSwnvcY.js";import"./DialogRoot-CgkDR7px.js";import"./x-DwR_BooL.js";import"./popover-BpB_EHTv.js";import"./overlay-anchored-XMyps_Cs.js";import"./numeric-defaults-DSEJjs7i.js";import"./TooltipProvider-DC4UeEgD.js";import"./safePolygon-DhY_Tslt.js";import"./useFocus-Da26qj62.js";import"./FloatingPortalLite-Do-gFEHF.js";import"./usePositioner-DcLHBHIU.js";import"./DirectionContext-DcGCmC4x.js";import"./PopoverPopup-r1zfY2vQ.js";import"./useTriggerFocusGuards-WfbwHaSC.js";import"./useTriggerSwitchTransition-lWDHRYN0.js";import"./useAnchoredPopupScrollLock-BB6HQXH_.js";import"./ToolbarRootContext-DvCpgLsn.js";import"./PreviewCardPopup-CsrzCPI2.js";import"./use-group-length-wGsaeLiF.js";import"./useTranslation-CZ4MdD_0.js";const{expect:u,fn:f,userEvent:i,within:l}=__STORYBOOK_MODULE_TEST__;function w(e){const[m,t]=r.useState(e.open),[a,y]=r.useState("Product notes"),[g,b]=r.useState(""),s=r.useId();return r.useEffect(()=>t(e.open),[e.open]),o.jsxs("div",{className:"pf-story-grid",children:[o.jsx(v,{onClick:()=>t(!0),children:"Open form modal"}),o.jsx("output",{"aria-live":"polite",children:g}),o.jsx(h,{...e,open:m,formName:s,onOpenChange:n=>{t(n),e.onOpenChange(n)},onCancel:()=>{t(!1),e.onCancel()},children:o.jsx("form",{id:`form_${s}`,onSubmit:n=>{n.preventDefault(),b(`Saved locally: ${a}`),t(!1)},children:o.jsxs("label",{htmlFor:`${s}-name`,className:"pf-story-modal-core-choices",children:["Name",o.jsx(x,{id:`${s}-name`,value:a,onChange:n=>y(n.target.value),required:!0})]})})})]})}const Ve={title:"Patterns/Form Modal",component:h,tags:["autodocs"],args:{open:!1,title:"Edit details",confirmLabel:"Save",cancelLabel:"Cancel",onOpenChange:f(),onCancel:f(),onConfirm:f(),children:null},argTypes:{open:{control:"boolean"},title:{control:"text"},confirmLabel:{control:"text"},cancelLabel:{control:"text"},children:{control:!1},formName:{control:!1},onOpenChange:{control:!1},onCancel:{control:!1},onConfirm:{control:!1,description:"Declared by the current type but not invoked by Modal. Confirm submits the external form named form_${formName}; use its onSubmit."}},parameters:{docs:{description:{component:"For the actual Product/Project duplicate modals and the create/edit sheets, open [Application form flows](?path=/docs/patterns-forms-application-form-flows--docs). This page documents the reusable shell contract. Actual proxy Modal: controlled open/onOpenChange, title, footer labels, children and external formName. The footer confirms through native form submission to id form_${formName}; the host form owns onSubmit, validation and persistence. Although onConfirm is currently required by its type, the implementation does not invoke it. This fixture deliberately demonstrates the real form contract and never fakes that callback. Cancel invokes onCancel; the host closes it. The local form saves to visible text only. This is distinct from DialogCore confirmation and does not add an unsaved-draft policy."}}},render:e=>o.jsx(w,{...e})},p={},c={args:{open:!0},parameters:{docs:{story:{inline:!1,height:480}}}},d={play:async({canvasElement:e,args:m})=>{const t=l(e);await i.click(t.getByRole("button",{name:"Open form modal"}));const a=l(await l(document.body).findByRole("dialog",{name:"Edit details"}));await i.clear(a.getByRole("textbox",{name:"Name"})),await i.type(a.getByRole("textbox",{name:"Name"}),"Updated title"),await i.click(a.getByRole("button",{name:"Save"})),await u(t.getByText("Saved locally: Updated title")).toBeVisible(),await u(m.onConfirm).not.toHaveBeenCalled(),await i.click(t.getByRole("button",{name:"Open form modal"})),await i.click(l(await l(document.body).findByRole("dialog",{name:"Edit details"})).getByRole("button",{name:"Cancel"})),await u(m.onCancel).toHaveBeenCalled()}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
}`,...d.parameters?.docs?.source}}};const qe=["Playground","InitiallyOpen","SubmitAndCancel"];export{c as InitiallyOpen,p as Playground,d as SubmitAndCancel,qe as __namedExportsOrder,Ve as default};
