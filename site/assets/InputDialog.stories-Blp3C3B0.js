import{j as s,r as c}from"./iframe-Bh2O1w89.js";/* empty css                      */import{B as v}from"./button-CT1qPFRp.js";import{I as f}from"./input-dialog-D1LKt7eX.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-lwedfUwP.js";import"./useRender-fg4K0sho.js";import"./useRenderElement-Dnvfbt_9.js";import"./Indicator-C5Gu7pK6.js";import"./cn-a2cGjBH1.js";import"./Button-Dhdi1ZYP.js";import"./useButton-BuKQ89sR.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-Dnb_L8lt.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-Qoqb8Kgv.js";import"./createLucideIcon-CgQKyCtd.js";/* empty css                            */import"./dialog-BUNNY3Xv.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-Bk-GSg7L.js";import"./overlay-events-BSP1W_aF.js";import"./as-child-button-BjZwN2IX.js";import"./AlertDialogTrigger-Bwtap8GZ.js";import"./DialogTrigger-Ch5yMpwK.js";import"./useOpenInteractionType-BHOq0OFA.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-CH00F4E0.js";import"./useOnMount-1PPtN531.js";import"./useAnimationFrame-DYP9xRPL.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-BHlkIcrZ.js";import"./index-CFZp5eYp.js";import"./index-CsIYo0l3.js";import"./reason-parts-BD20FX2d.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-DoDanc9w.js";import"./with-selector-CuPaWs_x.js";import"./useValueAsRef-DFM8tvXY.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-KU3ADvst.js";import"./useOpenChangeComplete-B4XpsXg-.js";import"./useTransitionStatus-DFxLnNGS.js";import"./useValueChanged-BjnZnRMI.js";import"./store-E_z9qDna.js";import"./useBaseUiId-CWj62lck.js";import"./composite-DrRmP47D.js";import"./inertValue-BPBOGTVX.js";import"./usePopupHandleStore-OYLz2fFO.js";import"./DialogRoot-CKMJiPsp.js";import"./x-C0dRjY6i.js";import"./input-DNZNtIuc.js";import"./field-presentation-DjlQpjLF.js";/* empty css                    */import"./useTranslation-C5-Mih3P.js";const{expect:y,userEvent:a,waitFor:w,within:n}=__STORYBOOK_MODULE_TEST__;function b(e){const[r,o]=c.useState(e.open),[t,i]=c.useState(e.initialValue);return c.useEffect(()=>o(e.open),[e.open]),c.useEffect(()=>i(e.initialValue),[e.initialValue]),s.jsxs("div",{className:"pf-story-regular-stack",children:[s.jsx(v,{onClick:()=>o(!0),children:"Rename formula"}),s.jsx(f,{...e,open:r,initialValue:t,onOpenChange:l=>{o(l),e.onOpenChange(l)},onConfirm:async l=>{await e.onConfirm(l),i(l)}}),s.jsxs("p",{role:"status",className:"pf-story-note",children:["Saved name: ",t||"none"]})]})}const Ce={title:"Components/Overlays/Input Dialog",component:f,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Controlled single-text dialog used for renaming. Each opening resets the draft from initialValue. Enter confirms the trimmed text unless Shift is held. A blank value cannot be saved. While an async save is pending, the dialog disables its controls and blocks dismissal. Success closes the dialog and restores focus to the opener. Failure keeps the draft for retry."}}},args:{open:!1,initialValue:"Oat drink",title:"Rename formula",placeholder:"Formula name",confirmLabel:"Save name",cancelLabel:"Cancel",onConfirm:()=>{},onOpenChange:()=>{}},argTypes:{open:{control:"boolean"},initialValue:{control:"text"},title:{control:"text"},placeholder:{control:"text"},confirmLabel:{control:"text"},cancelLabel:{control:"text"},onConfirm:{action:"name confirmed"},onOpenChange:{action:"open changed"}},render:e=>s.jsx(b,{...e})},m={},p={args:{initialValue:""}},d={args:{title:void 0,placeholder:void 0,confirmLabel:void 0,cancelLabel:void 0}},u={play:async({canvasElement:e})=>{const r=n(e),o=r.getByRole("button",{name:"Rename formula"});await a.click(o);const t=n(await n(document.body).findByRole("dialog")),i=t.getByRole("textbox",{name:"Rename formula"});await a.clear(i),await a.type(i,"   "),await y(t.getByRole("button",{name:"Save name"})).toBeDisabled(),await a.type(i,"Barley drink  {Enter}"),await w(()=>y(r.getByRole("status")).toHaveTextContent("Saved name: Barley drink")),await y(o).toHaveFocus()}},g={play:async({canvasElement:e})=>{const o=n(e).getByRole("button",{name:"Rename formula"});await a.click(o);let t=n(await n(document.body).findByRole("dialog"));await a.clear(t.getByRole("textbox")),await a.type(t.getByRole("textbox"),"Unsaved name"),await a.click(t.getByRole("button",{name:"Cancel"})),await a.click(o),t=n(await n(document.body).findByRole("dialog")),await y(t.getByRole("textbox")).toHaveValue("Oat drink"),await a.click(t.getByRole("button",{name:"Cancel"}))}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:"{}",...m.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    initialValue: ""
  }
}`,...p.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    title: undefined,
    placeholder: undefined,
    confirmLabel: undefined,
    cancelLabel: undefined
  }
}`,...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("button", {
      name: "Rename formula"
    });
    await userEvent.click(trigger);
    const dialog = within(await within(document.body).findByRole("dialog"));
    const input = dialog.getByRole("textbox", {
      name: "Rename formula"
    });
    await userEvent.clear(input);
    await userEvent.type(input, "   ");
    await expect(dialog.getByRole("button", {
      name: "Save name"
    })).toBeDisabled();
    await userEvent.type(input, "Barley drink  {Enter}");
    await waitFor(() => expect(canvas.getByRole("status")).toHaveTextContent("Saved name: Barley drink"));
    await expect(trigger).toHaveFocus();
  }
}`,...u.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("button", {
      name: "Rename formula"
    });
    await userEvent.click(trigger);
    let dialog = within(await within(document.body).findByRole("dialog"));
    await userEvent.clear(dialog.getByRole("textbox"));
    await userEvent.type(dialog.getByRole("textbox"), "Unsaved name");
    await userEvent.click(dialog.getByRole("button", {
      name: "Cancel"
    }));
    await userEvent.click(trigger);
    dialog = within(await within(document.body).findByRole("dialog"));
    await expect(dialog.getByRole("textbox")).toHaveValue("Oat drink");
    await userEvent.click(dialog.getByRole("button", {
      name: "Cancel"
    }));
  }
}`,...g.parameters?.docs?.source}}};const Se=["Playground","EmptyInitialValue","LocalizedDefaults","TrimAndConfirm","CancelDiscardsDraft"];export{g as CancelDiscardsDraft,p as EmptyInitialValue,d as LocalizedDefaults,m as Playground,u as TrimAndConfirm,Se as __namedExportsOrder,Ce as default};
