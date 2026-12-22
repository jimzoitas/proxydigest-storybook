import{j as o,r}from"./iframe-immX5XYj.js";/* empty css                      */import{B as v}from"./button-BmgAJLvT.js";import{I as x}from"./input-D6bsmxlZ.js";import{M as h}from"./modal-core-CnZltUaa.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-CsERhBl3.js";import"./useRender-Dbr74T2c.js";import"./useRenderElement-BafIqLDt.js";import"./Indicator-MjvcDkbZ.js";import"./cn-a2cGjBH1.js";import"./Button-i7VfapRq.js";import"./useButton-DDSMiFMt.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-4fEr3e79.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BTdcChIM.js";import"./createLucideIcon-5PtV2NKY.js";import"./field-presentation-DvYTT4lJ.js";/* empty css                    */import"./composed-surface-Ce1o8mLB.js";import"./dialog-CyZUZ_m-.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-BhoOJufz.js";import"./overlay-events-DW1lbiIB.js";import"./as-child-button-BjnUXqrc.js";import"./AlertDialogTrigger-CCv2CRtG.js";import"./DialogTrigger-CjEKgtZg.js";import"./useOpenInteractionType-DZ2-pLfx.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-B5GtIAOU.js";import"./useOnMount-YfYh1iFm.js";import"./useAnimationFrame-DgRoMwr8.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-C1XmELXZ.js";import"./index-DBpJbEB6.js";import"./index-uJUyyLxt.js";import"./reason-parts-CN0CS1f1.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-BKr-hdue.js";import"./with-selector-Bx7zGFyi.js";import"./useValueAsRef-jzFnt_3N.js";import"./FloatingRootStore-D6x1x6sP.js";import"./useOpenChangeComplete-C6_S2Bjh.js";import"./useTransitionStatus-CEaqHwq2.js";import"./useValueChanged-CetZh08j.js";import"./store-CZ0FXbv3.js";import"./useBaseUiId-BoyN5mhH.js";import"./composite-DrRmP47D.js";import"./inertValue-BNywhKE7.js";import"./usePopupHandleStore-B9ImbIMc.js";import"./DialogRoot-911142OJ.js";import"./x-BSO6ZXhI.js";import"./popover-DdM2c_qY.js";import"./overlay-anchored-C4vYsdK5.js";import"./numeric-defaults-sbxQajHi.js";import"./TooltipProvider-D8eZDz7k.js";import"./safePolygon-x0BLhn--.js";import"./useFocus-CBOBflQQ.js";import"./FloatingPortalLite-CLHKJptn.js";import"./usePositioner-Cegw36ch.js";import"./DirectionContext-BpDjMbUI.js";import"./PopoverPopup-Bkeg1WbA.js";import"./useTriggerFocusGuards-gfPoOmpB.js";import"./useTriggerSwitchTransition-BKdJQvaL.js";import"./useAnchoredPopupScrollLock-BDJEmZd7.js";import"./ToolbarRootContext-CzG6owFX.js";import"./PreviewCardPopup-_GimyV1K.js";import"./use-group-length-DBASL5Y8.js";import"./useTranslation-Db1hi92L.js";const{expect:u,fn:f,userEvent:i,within:l}=__STORYBOOK_MODULE_TEST__;function w(e){const[m,t]=r.useState(e.open),[a,y]=r.useState("Product notes"),[g,b]=r.useState(""),s=r.useId();return r.useEffect(()=>t(e.open),[e.open]),o.jsxs("div",{className:"pf-story-grid",children:[o.jsx(v,{onClick:()=>t(!0),children:"Open form modal"}),o.jsx("output",{"aria-live":"polite",children:g}),o.jsx(h,{...e,open:m,formName:s,onOpenChange:n=>{t(n),e.onOpenChange(n)},onCancel:()=>{t(!1),e.onCancel()},children:o.jsx("form",{id:`form_${s}`,onSubmit:n=>{n.preventDefault(),b(`Saved locally: ${a}`),t(!1)},children:o.jsxs("label",{htmlFor:`${s}-name`,className:"pf-story-modal-core-choices",children:["Name",o.jsx(x,{id:`${s}-name`,value:a,onChange:n=>y(n.target.value),required:!0})]})})})]})}const Ve={title:"Patterns/Form Modal",component:h,tags:["autodocs"],args:{open:!1,title:"Edit details",confirmLabel:"Save",cancelLabel:"Cancel",onOpenChange:f(),onCancel:f(),onConfirm:f(),children:null},argTypes:{open:{control:"boolean"},title:{control:"text"},confirmLabel:{control:"text"},cancelLabel:{control:"text"},children:{control:!1},formName:{control:!1},onOpenChange:{control:!1},onCancel:{control:!1},onConfirm:{control:!1,description:"Declared by the current type but not invoked by Modal. Confirm submits the external form named form_${formName}; use its onSubmit."}},parameters:{docs:{description:{component:"For the actual Product/Project duplicate modals and the create/edit sheets, open [Application form flows](?path=/docs/patterns-forms-application-form-flows--docs). This page documents the reusable shell contract. Actual proxy Modal: controlled open/onOpenChange, title, footer labels, children and external formName. The footer confirms through native form submission to id form_${formName}; the host form owns onSubmit, validation and persistence. Although onConfirm is currently required by its type, the implementation does not invoke it. This fixture deliberately demonstrates the real form contract and never fakes that callback. Cancel invokes onCancel; the host closes it. The local form saves to visible text only. This is distinct from DialogCore confirmation and does not add an unsaved-draft policy."}}},render:e=>o.jsx(w,{...e})},p={},c={args:{open:!0},parameters:{docs:{story:{inline:!1,height:480}}}},d={play:async({canvasElement:e,args:m})=>{const t=l(e);await i.click(t.getByRole("button",{name:"Open form modal"}));const a=l(await l(document.body).findByRole("dialog",{name:"Edit details"}));await i.clear(a.getByRole("textbox",{name:"Name"})),await i.type(a.getByRole("textbox",{name:"Name"}),"Updated title"),await i.click(a.getByRole("button",{name:"Save"})),await u(t.getByText("Saved locally: Updated title")).toBeVisible(),await u(m.onConfirm).not.toHaveBeenCalled(),await i.click(t.getByRole("button",{name:"Open form modal"})),await i.click(l(await l(document.body).findByRole("dialog",{name:"Edit details"})).getByRole("button",{name:"Cancel"})),await u(m.onCancel).toHaveBeenCalled()}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
