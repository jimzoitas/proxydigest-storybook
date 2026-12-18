import{j as o,r}from"./iframe-BpFKmz7z.js";/* empty css                      */import{B as v}from"./button-BaBq9nve.js";import{I as x}from"./input-QP2p9a6F.js";import{M as h}from"./modal-core-D4JBgwt1.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-B7BLI3ea.js";import"./useRender-Bjrjcuyc.js";import"./useRenderElement-BMpKdsTn.js";import"./Indicator-CLoMpOeu.js";import"./cn-a2cGjBH1.js";import"./Button-C5VpyF7Y.js";import"./useButton-WPJiEmu4.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-wePfY-jZ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-CjRdXuYM.js";import"./createLucideIcon-BDbBdcHb.js";import"./field-presentation-CpFBH26D.js";/* empty css                    */import"./composed-surface-idOjNrT8.js";import"./dialog-Ck5e7kjg.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-BinCvWyo.js";import"./overlay-events-D8lqNvd7.js";import"./as-child-button-D-XwoxmC.js";import"./AlertDialogTrigger-b8R9IlwC.js";import"./DialogTrigger-umfqBIgN.js";import"./useOpenInteractionType-TGPWbrjL.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-Ck53_DJh.js";import"./useOnMount-Mi5DRSMw.js";import"./useAnimationFrame-CvOhL4WE.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-CA8wQtHp.js";import"./index-BjaLWxHi.js";import"./index-B71ZDfNh.js";import"./reason-parts-BymtMScj.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-DloStiAj.js";import"./with-selector-DasNG362.js";import"./useValueAsRef-DYOmnyV6.js";import"./FloatingRootStore-DSNKSLWH.js";import"./useOpenChangeComplete-ecK3Hvtz.js";import"./useTransitionStatus-BbSL-QeV.js";import"./useValueChanged-xSxq7zk2.js";import"./store-D2ezIuTN.js";import"./useBaseUiId-CBfEQRG-.js";import"./composite-DrRmP47D.js";import"./inertValue-C2-LQu7N.js";import"./usePopupHandleStore-DIryhsKI.js";import"./DialogRoot-D4itSp16.js";import"./x-BtUMLwYv.js";import"./popover-Df_mW_KB.js";import"./overlay-anchored-B1kGDO9O.js";import"./numeric-defaults-BBH2NAi5.js";import"./TooltipProvider-BxkHMMTL.js";import"./safePolygon-CBbHuj_k.js";import"./useFocus-Dq9-Qws7.js";import"./FloatingPortalLite-ChGnuEs4.js";import"./usePositioner-B7i3hDJU.js";import"./DirectionContext-DSKI1vgP.js";import"./PopoverPopup-CCWtH6G-.js";import"./useTriggerFocusGuards-D0_blpl-.js";import"./useTriggerSwitchTransition-qKDN0bhQ.js";import"./useAnchoredPopupScrollLock-DO46aT8q.js";import"./ToolbarRootContext-Dx5gX3Uu.js";import"./PreviewCardPopup-DObOA8Gl.js";import"./use-group-length-CuOTZhAT.js";import"./useTranslation-sizE0eQG.js";const{expect:u,fn:f,userEvent:i,within:l}=__STORYBOOK_MODULE_TEST__;function w(e){const[m,t]=r.useState(e.open),[a,y]=r.useState("Product notes"),[g,b]=r.useState(""),s=r.useId();return r.useEffect(()=>t(e.open),[e.open]),o.jsxs("div",{className:"pf-story-grid",children:[o.jsx(v,{onClick:()=>t(!0),children:"Open form modal"}),o.jsx("output",{"aria-live":"polite",children:g}),o.jsx(h,{...e,open:m,formName:s,onOpenChange:n=>{t(n),e.onOpenChange(n)},onCancel:()=>{t(!1),e.onCancel()},children:o.jsx("form",{id:`form_${s}`,onSubmit:n=>{n.preventDefault(),b(`Saved locally: ${a}`),t(!1)},children:o.jsxs("label",{htmlFor:`${s}-name`,className:"pf-story-modal-core-choices",children:["Name",o.jsx(x,{id:`${s}-name`,value:a,onChange:n=>y(n.target.value),required:!0})]})})})]})}const Ve={title:"Patterns/Form Modal",component:h,tags:["autodocs"],args:{open:!1,title:"Edit details",confirmLabel:"Save",cancelLabel:"Cancel",onOpenChange:f(),onCancel:f(),onConfirm:f(),children:null},argTypes:{open:{control:"boolean"},title:{control:"text"},confirmLabel:{control:"text"},cancelLabel:{control:"text"},children:{control:!1},formName:{control:!1},onOpenChange:{control:!1},onCancel:{control:!1},onConfirm:{control:!1,description:"Declared by the current type but not invoked by Modal. Confirm submits the external form named form_${formName}; use its onSubmit."}},parameters:{docs:{description:{component:"For the actual Product/Project duplicate modals and the create/edit sheets, open [Application form flows](?path=/docs/patterns-forms-application-form-flows--docs). This page documents the reusable shell contract. Actual proxy Modal: controlled open/onOpenChange, title, footer labels, children and external formName. The footer confirms through native form submission to id form_${formName}; the host form owns onSubmit, validation and persistence. Although onConfirm is currently required by its type, the implementation does not invoke it. This fixture deliberately demonstrates the real form contract and never fakes that callback. Cancel invokes onCancel; the host closes it. The local form saves to visible text only. This is distinct from DialogCore confirmation and does not add an unsaved-draft policy."}}},render:e=>o.jsx(w,{...e})},p={},c={args:{open:!0},parameters:{docs:{story:{inline:!1,height:480}}}},d={play:async({canvasElement:e,args:m})=>{const t=l(e);await i.click(t.getByRole("button",{name:"Open form modal"}));const a=l(await l(document.body).findByRole("dialog",{name:"Edit details"}));await i.clear(a.getByRole("textbox",{name:"Name"})),await i.type(a.getByRole("textbox",{name:"Name"}),"Updated title"),await i.click(a.getByRole("button",{name:"Save"})),await u(t.getByText("Saved locally: Updated title")).toBeVisible(),await u(m.onConfirm).not.toHaveBeenCalled(),await i.click(t.getByRole("button",{name:"Open form modal"})),await i.click(l(await l(document.body).findByRole("dialog",{name:"Edit details"})).getByRole("button",{name:"Cancel"})),await u(m.onCancel).toHaveBeenCalled()}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
