import{j as o,r}from"./iframe-CQoO2a-g.js";/* empty css                      */import{B as v}from"./button-DTyV9FIE.js";import{I as x}from"./input-BZB2joAS.js";import{M as h}from"./modal-core-BArD9q4w.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-Bkpn3x2D.js";import"./useRender-CxpDQHYI.js";import"./useRenderElement-CsoAtTM_.js";import"./Indicator-DMp0twI5.js";import"./cn-a2cGjBH1.js";import"./Button-C7w7oeyi.js";import"./useButton-CZw1uYus.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BWcCxQ9H.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-Dj68NZt_.js";import"./createLucideIcon-CgBoUIgm.js";import"./field-presentation-BwTaf9w7.js";/* empty css                    */import"./composed-surface-CrXF9uyQ.js";import"./dialog-CMa9JCDs.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-KaP3b4KS.js";import"./overlay-events-CVxI4tjV.js";import"./as-child-button-Ly7DiDZR.js";import"./AlertDialogTrigger-BNghQYSP.js";import"./DialogTrigger-2PEXd9YT.js";import"./useOpenInteractionType-D9y5zYIx.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-ie30KUPW.js";import"./useOnMount-DQd8bO6r.js";import"./useAnimationFrame-CCTOiuwZ.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-B-0vsCiw.js";import"./index-BFN_uSen.js";import"./index-BCh4S4-4.js";import"./reason-parts-DHxvwJBG.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-BDghPeGi.js";import"./with-selector-dcoJQr9B.js";import"./useValueAsRef-CBER0slt.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-CTo87VKQ.js";import"./useOpenChangeComplete-5x4t5_eK.js";import"./useTransitionStatus-DJSB_R6Z.js";import"./useValueChanged-B_REIAcB.js";import"./store-BdXfig9w.js";import"./useBaseUiId-C5njh3gc.js";import"./composite-DrRmP47D.js";import"./inertValue-BLVThwlz.js";import"./usePopupHandleStore-DQThhq9O.js";import"./DialogRoot-Dv___zab.js";import"./x-bEFZPiRX.js";import"./popover-B56yPs1t.js";import"./overlay-anchored-y-tmuEQv.js";import"./numeric-defaults-DiayYBSE.js";import"./TooltipProvider-CZrPNQDe.js";import"./safePolygon-BSnABsF5.js";import"./useFocus-CpRMOhNn.js";import"./FloatingPortalLite-oYTusYSw.js";import"./usePositioner-Bb9yk3zz.js";import"./DirectionContext-DADp9tUa.js";import"./PopoverPopup-xmiqPI0W.js";import"./useTriggerFocusGuards-BNOzFU0K.js";import"./useTriggerSwitchTransition-BAJxMmEU.js";import"./useAnchoredPopupScrollLock-Bkor0Fgh.js";import"./ToolbarRootContext-Bqf1cUkG.js";import"./PreviewCardPopup-NiRP4cJ8.js";import"./use-group-length-CLX2P33z.js";import"./useTranslation-B3VEYkDv.js";const{expect:u,fn:f,userEvent:i,within:m}=__STORYBOOK_MODULE_TEST__;function w(e){const[l,t]=r.useState(e.open),[a,y]=r.useState("Product notes"),[g,b]=r.useState(""),s=r.useId();return r.useEffect(()=>t(e.open),[e.open]),o.jsxs("div",{className:"pf-story-grid",children:[o.jsx(v,{onClick:()=>t(!0),children:"Open form modal"}),o.jsx("output",{"aria-live":"polite",children:g}),o.jsx(h,{...e,open:l,formName:s,onOpenChange:n=>{t(n),e.onOpenChange(n)},onCancel:()=>{t(!1),e.onCancel()},children:o.jsx("form",{id:`form_${s}`,onSubmit:n=>{n.preventDefault(),b(`Saved locally: ${a}`),t(!1)},children:o.jsxs("label",{htmlFor:`${s}-name`,className:"pf-story-modal-core-choices",children:["Name",o.jsx(x,{id:`${s}-name`,value:a,onChange:n=>y(n.target.value),required:!0})]})})})]})}const qe={title:"Patterns/Form Modal",component:h,tags:["autodocs"],args:{open:!1,title:"Edit details",confirmLabel:"Save",cancelLabel:"Cancel",onOpenChange:f(),onCancel:f(),onConfirm:f(),children:null},argTypes:{open:{control:"boolean"},title:{control:"text"},confirmLabel:{control:"text"},cancelLabel:{control:"text"},children:{control:!1},formName:{control:!1},onOpenChange:{control:!1},onCancel:{control:!1},onConfirm:{control:!1,description:"Declared by the current type but not invoked by Modal. Confirm submits the external form named form_${formName}; use its onSubmit."}},parameters:{docs:{description:{component:"For the actual Product/Project duplicate modals and the create/edit sheets, open [Application form flows](?path=/docs/patterns-forms-application-form-flows--docs). This page documents the reusable shell contract. Actual proxy Modal: controlled open/onOpenChange, title, footer labels, children and external formName. The footer confirms through native form submission to id form_${formName}; the host form owns onSubmit, validation and persistence. Although onConfirm is currently required by its type, the implementation does not invoke it. This fixture deliberately demonstrates the real form contract and never fakes that callback. Cancel invokes onCancel; the host closes it. The local form saves to visible text only. This is distinct from DialogCore confirmation and does not add an unsaved-draft policy."}}},render:e=>o.jsx(w,{...e})},p={},c={args:{open:!0},parameters:{docs:{story:{inline:!1,height:480}}}},d={play:async({canvasElement:e,args:l})=>{const t=m(e);await i.click(t.getByRole("button",{name:"Open form modal"}));const a=m(await m(document.body).findByRole("dialog",{name:"Edit details"}));await i.clear(a.getByRole("textbox",{name:"Name"})),await i.type(a.getByRole("textbox",{name:"Name"}),"Updated title"),await i.click(a.getByRole("button",{name:"Save"})),await u(t.getByText("Saved locally: Updated title")).toBeVisible(),await u(l.onConfirm).not.toHaveBeenCalled(),await i.click(t.getByRole("button",{name:"Open form modal"})),await i.click(m(await m(document.body).findByRole("dialog",{name:"Edit details"})).getByRole("button",{name:"Cancel"})),await u(l.onCancel).toHaveBeenCalled()}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
