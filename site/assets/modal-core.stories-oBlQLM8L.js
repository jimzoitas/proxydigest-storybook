import{j as o,r}from"./iframe--lUCpGgJ.js";/* empty css                      */import{B as v}from"./button-BAmOVQeg.js";import{I as x}from"./input-s5qw11ga.js";import{M as h}from"./modal-core-DEKxVdMh.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-ChNmCH-Q.js";import"./useRender-aRmiq9Wg.js";import"./useRenderElement-p3KQMu65.js";import"./Indicator-BQThlt87.js";import"./cn-a2cGjBH1.js";import"./Button-V4mRU_4t.js";import"./useButton-CLntik08.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-bOg3ttA8.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-D4CmQA_B.js";import"./createLucideIcon-C5mvLbmv.js";import"./field-presentation-Cv92jW53.js";/* empty css                    */import"./composed-surface-CKww-Xa3.js";import"./dialog-WqPuKiQk.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-CDr3ggf8.js";import"./overlay-events-CnX-QLoA.js";import"./as-child-button-Cy5e64nk.js";import"./AlertDialogTrigger-jXuhMTTN.js";import"./DialogTrigger-CQBZrf8p.js";import"./useOpenInteractionType-C7ga23Y7.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-BnJoqPgA.js";import"./useOnMount-CKiozzbL.js";import"./useAnimationFrame-DJlJwFVj.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-D7AccLJt.js";import"./index-DF6pDMWZ.js";import"./index-yd6ni-bC.js";import"./reason-parts-DcNCdtyY.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-BtBE2jrx.js";import"./with-selector-DACimwEk.js";import"./useValueAsRef-BSBUC7yl.js";import"./FloatingRootStore-LyiEKf0l.js";import"./useOpenChangeComplete-BwGWjLw_.js";import"./useTransitionStatus-DUmdn6aK.js";import"./useValueChanged-B9-UOONt.js";import"./store-DdxhJapr.js";import"./useBaseUiId-CmvV9zgr.js";import"./composite-DrRmP47D.js";import"./inertValue-TlfOUCXb.js";import"./usePopupHandleStore-B0W7BehM.js";import"./DialogRoot-tFnms6QZ.js";import"./x-B_IGVZT9.js";import"./popover-CV9WLiHo.js";import"./overlay-anchored-DcYlw5Sq.js";import"./numeric-defaults-Da8AK_45.js";import"./TooltipProvider-DSWoVgs1.js";import"./safePolygon-DoXoHDdo.js";import"./useFocus-CshBwE5w.js";import"./FloatingPortalLite-D-UzxCMj.js";import"./usePositioner-AN-MOvSR.js";import"./DirectionContext-CKSJ0XQW.js";import"./PopoverPopup-BkD-V6PE.js";import"./useTriggerFocusGuards-BUuOI8Jq.js";import"./useTriggerSwitchTransition--I-mR-dS.js";import"./useAnchoredPopupScrollLock-DLoSyIyZ.js";import"./ToolbarRootContext-DhlZ8_28.js";import"./PreviewCardPopup-DEF-maZd.js";import"./use-group-length-DpqH5hbr.js";import"./useTranslation-B3C77Uty.js";const{expect:u,fn:f,userEvent:i,within:l}=__STORYBOOK_MODULE_TEST__;function w(e){const[m,t]=r.useState(e.open),[a,y]=r.useState("Product notes"),[g,b]=r.useState(""),s=r.useId();return r.useEffect(()=>t(e.open),[e.open]),o.jsxs("div",{className:"pf-story-grid",children:[o.jsx(v,{onClick:()=>t(!0),children:"Open form modal"}),o.jsx("output",{"aria-live":"polite",children:g}),o.jsx(h,{...e,open:m,formName:s,onOpenChange:n=>{t(n),e.onOpenChange(n)},onCancel:()=>{t(!1),e.onCancel()},children:o.jsx("form",{id:`form_${s}`,onSubmit:n=>{n.preventDefault(),b(`Saved locally: ${a}`),t(!1)},children:o.jsxs("label",{htmlFor:`${s}-name`,className:"pf-story-modal-core-choices",children:["Name",o.jsx(x,{id:`${s}-name`,value:a,onChange:n=>y(n.target.value),required:!0})]})})})]})}const Ve={title:"Patterns/Form Modal",component:h,tags:["autodocs"],args:{open:!1,title:"Edit details",confirmLabel:"Save",cancelLabel:"Cancel",onOpenChange:f(),onCancel:f(),onConfirm:f(),children:null},argTypes:{open:{control:"boolean"},title:{control:"text"},confirmLabel:{control:"text"},cancelLabel:{control:"text"},children:{control:!1},formName:{control:!1},onOpenChange:{control:!1},onCancel:{control:!1},onConfirm:{control:!1,description:"Declared by the current type but not invoked by Modal. Confirm submits the external form named form_${formName}; use its onSubmit."}},parameters:{docs:{description:{component:"For the actual Product/Project duplicate modals and the create/edit sheets, open [Application form flows](?path=/docs/patterns-forms-application-form-flows--docs). This page documents the reusable shell contract. Actual proxy Modal: controlled open/onOpenChange, title, footer labels, children and external formName. The footer confirms through native form submission to id form_${formName}; the host form owns onSubmit, validation and persistence. Although onConfirm is currently required by its type, the implementation does not invoke it. This fixture deliberately demonstrates the real form contract and never fakes that callback. Cancel invokes onCancel; the host closes it. The local form saves to visible text only. This is distinct from DialogCore confirmation and does not add an unsaved-draft policy."}}},render:e=>o.jsx(w,{...e})},p={},c={args:{open:!0},parameters:{docs:{story:{inline:!1,height:480}}}},d={play:async({canvasElement:e,args:m})=>{const t=l(e);await i.click(t.getByRole("button",{name:"Open form modal"}));const a=l(await l(document.body).findByRole("dialog",{name:"Edit details"}));await i.clear(a.getByRole("textbox",{name:"Name"})),await i.type(a.getByRole("textbox",{name:"Name"}),"Updated title"),await i.click(a.getByRole("button",{name:"Save"})),await u(t.getByText("Saved locally: Updated title")).toBeVisible(),await u(m.onConfirm).not.toHaveBeenCalled(),await i.click(t.getByRole("button",{name:"Open form modal"})),await i.click(l(await l(document.body).findByRole("dialog",{name:"Edit details"})).getByRole("button",{name:"Cancel"})),await u(m.onCancel).toHaveBeenCalled()}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
