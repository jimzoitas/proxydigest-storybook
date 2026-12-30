import{j as o,r}from"./iframe-B69oMrzx.js";/* empty css                      */import{B as v}from"./button-Cb6gaVmX.js";import{I as x}from"./input-d3YdRRJU.js";import{M as h}from"./modal-core-BuDvWsEi.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-DgyURsWo.js";import"./useRender-Qc0Dfvpw.js";import"./useRenderElement-uvKygCrS.js";import"./Indicator-Di03uPg_.js";import"./cn-a2cGjBH1.js";import"./Button-BZqgqhiP.js";import"./useButton-08JcNsG2.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BGD7jfQk.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BQjRs12D.js";import"./createLucideIcon-Bff3bk32.js";import"./field-presentation-XYtQNy54.js";/* empty css                    */import"./composed-surface-BXbI_KLp.js";import"./dialog-CHIwMtf6.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-BBhuZfX9.js";import"./overlay-events-DTKLzTV-.js";import"./as-child-button-BmgPW-mM.js";import"./AlertDialogTrigger-BTA4CZpn.js";import"./DialogTrigger-BXmtxNPV.js";import"./useOpenInteractionType-BhLFdyP-.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-B20nLTnV.js";import"./useOnMount-BWVFDxbU.js";import"./useAnimationFrame-Co37yyfz.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-A4ypEhQa.js";import"./index-CV5fMyIf.js";import"./index-D94Nps8l.js";import"./reason-parts-B_hpkUhN.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-w8fUjcte.js";import"./with-selector-BPxRF2t4.js";import"./useValueAsRef-riDCYBAW.js";import"./FloatingRootStore-DXyprZmF.js";import"./useOpenChangeComplete-DbTTZdbb.js";import"./useTransitionStatus-D1q0CDS-.js";import"./useValueChanged-CLMU9x5I.js";import"./store-DrVHfd9m.js";import"./useBaseUiId-Bo7VP1IA.js";import"./composite-DrRmP47D.js";import"./inertValue-C0eGclUW.js";import"./usePopupHandleStore-ByYxxVIc.js";import"./DialogRoot-BegC-cUZ.js";import"./x-Dxv7nZqv.js";import"./popover-s8ug6qnc.js";import"./overlay-anchored-CJAlW3VO.js";import"./numeric-defaults-Da8AK_45.js";import"./TooltipProvider-Bx6lSdQg.js";import"./safePolygon-Btba_pLt.js";import"./useFocus-B_bJ5HqB.js";import"./FloatingPortalLite-DOF1UVy0.js";import"./usePositioner-C0vLmpO8.js";import"./DirectionContext-BjzoifhI.js";import"./PopoverPopup-CzZx-7ld.js";import"./useTriggerFocusGuards-BhLJjPbb.js";import"./useTriggerSwitchTransition-tLorG-vq.js";import"./useAnchoredPopupScrollLock-BsXchED2.js";import"./ToolbarRootContext-CvYvSEgM.js";import"./PreviewCardPopup-GIJ8J4b6.js";import"./use-group-length-BuoQpfZu.js";import"./useTranslation-D9wtnHAe.js";const{expect:u,fn:f,userEvent:i,within:l}=__STORYBOOK_MODULE_TEST__;function w(e){const[m,t]=r.useState(e.open),[a,y]=r.useState("Product notes"),[g,b]=r.useState(""),s=r.useId();return r.useEffect(()=>t(e.open),[e.open]),o.jsxs("div",{className:"pf-story-grid",children:[o.jsx(v,{onClick:()=>t(!0),children:"Open form modal"}),o.jsx("output",{"aria-live":"polite",children:g}),o.jsx(h,{...e,open:m,formName:s,onOpenChange:n=>{t(n),e.onOpenChange(n)},onCancel:()=>{t(!1),e.onCancel()},children:o.jsx("form",{id:`form_${s}`,onSubmit:n=>{n.preventDefault(),b(`Saved locally: ${a}`),t(!1)},children:o.jsxs("label",{htmlFor:`${s}-name`,className:"pf-story-modal-core-choices",children:["Name",o.jsx(x,{id:`${s}-name`,value:a,onChange:n=>y(n.target.value),required:!0})]})})})]})}const Ve={title:"Patterns/Form Modal",component:h,tags:["autodocs"],args:{open:!1,title:"Edit details",confirmLabel:"Save",cancelLabel:"Cancel",onOpenChange:f(),onCancel:f(),onConfirm:f(),children:null},argTypes:{open:{control:"boolean"},title:{control:"text"},confirmLabel:{control:"text"},cancelLabel:{control:"text"},children:{control:!1},formName:{control:!1},onOpenChange:{control:!1},onCancel:{control:!1},onConfirm:{control:!1,description:"Declared by the current type but not invoked by Modal. Confirm submits the external form named form_${formName}; use its onSubmit."}},parameters:{docs:{description:{component:"For the actual Product/Project duplicate modals and the create/edit sheets, open [Application form flows](?path=/docs/patterns-forms-application-form-flows--docs). This page documents the reusable shell contract. Actual proxy Modal: controlled open/onOpenChange, title, footer labels, children and external formName. The footer confirms through native form submission to id form_${formName}; the host form owns onSubmit, validation and persistence. Although onConfirm is currently required by its type, the implementation does not invoke it. This fixture deliberately demonstrates the real form contract and never fakes that callback. Cancel invokes onCancel; the host closes it. The local form saves to visible text only. This is distinct from DialogCore confirmation and does not add an unsaved-draft policy."}}},render:e=>o.jsx(w,{...e})},p={},c={args:{open:!0},parameters:{docs:{story:{inline:!1,height:480}}}},d={play:async({canvasElement:e,args:m})=>{const t=l(e);await i.click(t.getByRole("button",{name:"Open form modal"}));const a=l(await l(document.body).findByRole("dialog",{name:"Edit details"}));await i.clear(a.getByRole("textbox",{name:"Name"})),await i.type(a.getByRole("textbox",{name:"Name"}),"Updated title"),await i.click(a.getByRole("button",{name:"Save"})),await u(t.getByText("Saved locally: Updated title")).toBeVisible(),await u(m.onConfirm).not.toHaveBeenCalled(),await i.click(t.getByRole("button",{name:"Open form modal"})),await i.click(l(await l(document.body).findByRole("dialog",{name:"Edit details"})).getByRole("button",{name:"Cancel"})),await u(m.onCancel).toHaveBeenCalled()}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
