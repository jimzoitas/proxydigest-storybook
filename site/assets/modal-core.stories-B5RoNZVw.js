import{j as o,r}from"./iframe-DjsGA563.js";/* empty css                      */import{B as v}from"./button-LG155_yh.js";import{I as x}from"./input-BEtNDqNd.js";import{M as h}from"./modal-core-DVZ_h6ge.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-CgQ1QYhL.js";import"./useRender-IyT20ebX.js";import"./useRenderElement-CdVmce1l.js";import"./Indicator-CmrD4xPH.js";import"./cn-a2cGjBH1.js";import"./Button-L2rSOt-M.js";import"./useButton-BT7KrKch.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-Bw1BmBn_.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DHnbHyvS.js";import"./createLucideIcon-Z8D7NMCU.js";import"./field-presentation-D6wmzHbA.js";/* empty css                    */import"./composed-surface-DuY7mkDo.js";import"./dialog-CsUTgtWn.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-AVUrw_4a.js";import"./overlay-events-kYF8kb6a.js";import"./as-child-button-DgXSSX0T.js";import"./AlertDialogTrigger-4DN27npN.js";import"./DialogTrigger-C6yKF818.js";import"./useOpenInteractionType-CwwnsyXj.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-DK4S4qgE.js";import"./useOnMount-C-5MPYQ6.js";import"./useAnimationFrame-DvfagH1N.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-BxmY4qQb.js";import"./index-BfQ_kvhK.js";import"./index-DXwroJVp.js";import"./reason-parts-ClmrBGL2.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-smNzADwW.js";import"./with-selector-DC61pNhE.js";import"./useValueAsRef-Bf0fLaIa.js";import"./FloatingRootStore-BH8tezP-.js";import"./useOpenChangeComplete-BcRulpTu.js";import"./useTransitionStatus-VcGj0kkd.js";import"./useValueChanged-B2pNf4dw.js";import"./store-CXPUS8cP.js";import"./useBaseUiId-B-ujyHsJ.js";import"./composite-DrRmP47D.js";import"./inertValue-BEtH0wmu.js";import"./usePopupHandleStore-CwwDrsgO.js";import"./DialogRoot-CXnyuVLH.js";import"./x-DnkSB0wr.js";import"./popover-CdlTso3L.js";import"./overlay-anchored-BJ_qJ_FL.js";import"./numeric-defaults-DSEJjs7i.js";import"./TooltipProvider-DEV1e4xh.js";import"./safePolygon-CO9FMkzk.js";import"./useFocus-CL9ISaKA.js";import"./FloatingPortalLite-DC2eQ8Nh.js";import"./usePositioner-DIqv0QMo.js";import"./DirectionContext-BErQ_L8M.js";import"./PopoverPopup-8ZOyEIVn.js";import"./useTriggerFocusGuards-BB2VtD9X.js";import"./useTriggerSwitchTransition-B10UHU9a.js";import"./useAnchoredPopupScrollLock-D8F1gX--.js";import"./ToolbarRootContext-CS941tyq.js";import"./PreviewCardPopup-Bjfc7nfC.js";import"./use-group-length-DxNZYR4i.js";import"./useTranslation-Dc5vSiaZ.js";const{expect:u,fn:f,userEvent:i,within:l}=__STORYBOOK_MODULE_TEST__;function w(e){const[m,t]=r.useState(e.open),[a,y]=r.useState("Product notes"),[g,b]=r.useState(""),s=r.useId();return r.useEffect(()=>t(e.open),[e.open]),o.jsxs("div",{className:"pf-story-grid",children:[o.jsx(v,{onClick:()=>t(!0),children:"Open form modal"}),o.jsx("output",{"aria-live":"polite",children:g}),o.jsx(h,{...e,open:m,formName:s,onOpenChange:n=>{t(n),e.onOpenChange(n)},onCancel:()=>{t(!1),e.onCancel()},children:o.jsx("form",{id:`form_${s}`,onSubmit:n=>{n.preventDefault(),b(`Saved locally: ${a}`),t(!1)},children:o.jsxs("label",{htmlFor:`${s}-name`,className:"pf-story-modal-core-choices",children:["Name",o.jsx(x,{id:`${s}-name`,value:a,onChange:n=>y(n.target.value),required:!0})]})})})]})}const Ve={title:"Patterns/Form Modal",component:h,tags:["autodocs"],args:{open:!1,title:"Edit details",confirmLabel:"Save",cancelLabel:"Cancel",onOpenChange:f(),onCancel:f(),onConfirm:f(),children:null},argTypes:{open:{control:"boolean"},title:{control:"text"},confirmLabel:{control:"text"},cancelLabel:{control:"text"},children:{control:!1},formName:{control:!1},onOpenChange:{control:!1},onCancel:{control:!1},onConfirm:{control:!1,description:"Declared by the current type but not invoked by Modal. Confirm submits the external form named form_${formName}; use its onSubmit."}},parameters:{docs:{description:{component:"For the actual Product/Project duplicate modals and the create/edit sheets, open [Application form flows](?path=/docs/patterns-forms-application-form-flows--docs). This page documents the reusable shell contract. Actual proxy Modal: controlled open/onOpenChange, title, footer labels, children and external formName. The footer confirms through native form submission to id form_${formName}; the host form owns onSubmit, validation and persistence. Although onConfirm is currently required by its type, the implementation does not invoke it. This fixture deliberately demonstrates the real form contract and never fakes that callback. Cancel invokes onCancel; the host closes it. The local form saves to visible text only. This is distinct from DialogCore confirmation and does not add an unsaved-draft policy."}}},render:e=>o.jsx(w,{...e})},p={},c={args:{open:!0},parameters:{docs:{story:{inline:!1,height:480}}}},d={play:async({canvasElement:e,args:m})=>{const t=l(e);await i.click(t.getByRole("button",{name:"Open form modal"}));const a=l(await l(document.body).findByRole("dialog",{name:"Edit details"}));await i.clear(a.getByRole("textbox",{name:"Name"})),await i.type(a.getByRole("textbox",{name:"Name"}),"Updated title"),await i.click(a.getByRole("button",{name:"Save"})),await u(t.getByText("Saved locally: Updated title")).toBeVisible(),await u(m.onConfirm).not.toHaveBeenCalled(),await i.click(t.getByRole("button",{name:"Open form modal"})),await i.click(l(await l(document.body).findByRole("dialog",{name:"Edit details"})).getByRole("button",{name:"Cancel"})),await u(m.onCancel).toHaveBeenCalled()}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
