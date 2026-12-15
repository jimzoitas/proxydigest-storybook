import{j as o,r}from"./iframe-EhZ2EXND.js";/* empty css                      */import{B as v}from"./button-CVZlMf3e.js";import{I as x}from"./input-DgXK_t25.js";import{M as h}from"./modal-core-EI72yy7d.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-C6BIhPQ8.js";import"./useRender-Cbky6-8l.js";import"./useRenderElement-C2ZhU_H_.js";import"./Indicator-BgJeMyn_.js";import"./cn-a2cGjBH1.js";import"./Button-Dou3fiEi.js";import"./useButton-Byj8YCa6.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-D2stK-Tz.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-C32Z0NM7.js";import"./createLucideIcon-BnKsvRgh.js";import"./field-presentation-CkxpjlFH.js";/* empty css                    */import"./composed-surface-BNK5z-ev.js";import"./dialog-BlHk3QSR.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-v7tDV5dm.js";import"./overlay-events-BirQuKFd.js";import"./as-child-button-hwne__H2.js";import"./AlertDialogTrigger-Zah0c68B.js";import"./DialogTrigger-7aMpA6mk.js";import"./useOpenInteractionType-B810tntv.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-DtXaRXCc.js";import"./useOnMount-DXWZEn5k.js";import"./useAnimationFrame-eh4myq2r.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-BuSrID_r.js";import"./index-O8OuFb0B.js";import"./index-D-Wgo6up.js";import"./reason-parts-d16WPuxj.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-D7Kdv4yB.js";import"./with-selector-CmkYO6pU.js";import"./useValueAsRef-DOE9wSPE.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-DnMDPQp2.js";import"./useOpenChangeComplete-DaYkeSFx.js";import"./useTransitionStatus-BqHFLrUV.js";import"./useValueChanged-CfK0CWse.js";import"./store-9LquNHEg.js";import"./useBaseUiId-DOk-gDSu.js";import"./composite-DrRmP47D.js";import"./inertValue-jxTtwpYZ.js";import"./usePopupHandleStore-MHNftCxu.js";import"./DialogRoot--3Y68kn0.js";import"./x-dDt71hxu.js";import"./popover-D7QQS3gC.js";import"./overlay-anchored-Bl3Yh8mX.js";import"./numeric-defaults-C8oNDY07.js";import"./TooltipProvider-Ba5BdzhN.js";import"./safePolygon-CAjSLD8X.js";import"./useFocus-CPF4HUeF.js";import"./FloatingPortalLite-Dc9zwNOI.js";import"./usePositioner-DNgDPqw6.js";import"./DirectionContext-DuKD887B.js";import"./PopoverPopup-6gs_ueDk.js";import"./useTriggerFocusGuards-C5KvvuOD.js";import"./useTriggerSwitchTransition-Cx_ghXrh.js";import"./useAnchoredPopupScrollLock-CmVoEnv1.js";import"./ToolbarRootContext-CD_qaQOa.js";import"./PreviewCardPopup-ELSK_byG.js";import"./use-group-length-CDuq0dd6.js";import"./useTranslation-Ma9IPgW6.js";const{expect:u,fn:f,userEvent:i,within:m}=__STORYBOOK_MODULE_TEST__;function w(e){const[l,t]=r.useState(e.open),[a,y]=r.useState("Product notes"),[g,b]=r.useState(""),s=r.useId();return r.useEffect(()=>t(e.open),[e.open]),o.jsxs("div",{className:"pf-story-grid",children:[o.jsx(v,{onClick:()=>t(!0),children:"Open form modal"}),o.jsx("output",{"aria-live":"polite",children:g}),o.jsx(h,{...e,open:l,formName:s,onOpenChange:n=>{t(n),e.onOpenChange(n)},onCancel:()=>{t(!1),e.onCancel()},children:o.jsx("form",{id:`form_${s}`,onSubmit:n=>{n.preventDefault(),b(`Saved locally: ${a}`),t(!1)},children:o.jsxs("label",{htmlFor:`${s}-name`,className:"pf-story-modal-core-choices",children:["Name",o.jsx(x,{id:`${s}-name`,value:a,onChange:n=>y(n.target.value),required:!0})]})})})]})}const qe={title:"Patterns/Form Modal",component:h,tags:["autodocs"],args:{open:!1,title:"Edit details",confirmLabel:"Save",cancelLabel:"Cancel",onOpenChange:f(),onCancel:f(),onConfirm:f(),children:null},argTypes:{open:{control:"boolean"},title:{control:"text"},confirmLabel:{control:"text"},cancelLabel:{control:"text"},children:{control:!1},formName:{control:!1},onOpenChange:{control:!1},onCancel:{control:!1},onConfirm:{control:!1,description:"Declared by the current type but not invoked by Modal. Confirm submits the external form named form_${formName}; use its onSubmit."}},parameters:{docs:{description:{component:"For the actual Product/Project duplicate modals and the create/edit sheets, open [Application form flows](?path=/docs/patterns-forms-application-form-flows--docs). This page documents the reusable shell contract. Actual proxy Modal: controlled open/onOpenChange, title, footer labels, children and external formName. The footer confirms through native form submission to id form_${formName}; the host form owns onSubmit, validation and persistence. Although onConfirm is currently required by its type, the implementation does not invoke it. This fixture deliberately demonstrates the real form contract and never fakes that callback. Cancel invokes onCancel; the host closes it. The local form saves to visible text only. This is distinct from DialogCore confirmation and does not add an unsaved-draft policy."}}},render:e=>o.jsx(w,{...e})},p={},c={args:{open:!0},parameters:{docs:{story:{inline:!1,height:480}}}},d={play:async({canvasElement:e,args:l})=>{const t=m(e);await i.click(t.getByRole("button",{name:"Open form modal"}));const a=m(await m(document.body).findByRole("dialog",{name:"Edit details"}));await i.clear(a.getByRole("textbox",{name:"Name"})),await i.type(a.getByRole("textbox",{name:"Name"}),"Updated title"),await i.click(a.getByRole("button",{name:"Save"})),await u(t.getByText("Saved locally: Updated title")).toBeVisible(),await u(l.onConfirm).not.toHaveBeenCalled(),await i.click(t.getByRole("button",{name:"Open form modal"})),await i.click(m(await m(document.body).findByRole("dialog",{name:"Edit details"})).getByRole("button",{name:"Cancel"})),await u(l.onCancel).toHaveBeenCalled()}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
