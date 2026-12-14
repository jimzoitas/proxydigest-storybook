import{j as s,r as c}from"./iframe-B0dnxg95.js";/* empty css                      */import{B as v}from"./button-CEPx8x9Y.js";import{I as f}from"./input-dialog-CTc6fC_p.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-dlNF2Vgp.js";import"./useRender-D7GJ-Ukh.js";import"./useRenderElement-Bb3Qg_j3.js";import"./Indicator-DQ5ca-Ri.js";import"./cn-a2cGjBH1.js";import"./Button-BWfApVVf.js";import"./useButton-Djyzxebc.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DmjrvSrn.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BKrlqUpd.js";import"./createLucideIcon-CrsPa8Pl.js";/* empty css                            */import"./dialog-B5-J0V8G.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-C26jlNic.js";import"./overlay-events-BVXS_hWy.js";import"./as-child-button-p-UcbVE6.js";import"./AlertDialogTrigger-ChnagpKJ.js";import"./DialogTrigger-C-WQP151.js";import"./useOpenInteractionType-BpxN-5Wa.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-CNDi_50O.js";import"./useOnMount-CcKmkGRr.js";import"./useAnimationFrame-Cog-6ru2.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-wKQq4lmZ.js";import"./index-x5Qij0tS.js";import"./index-7SUBgLoJ.js";import"./reason-parts-BC1bOfl3.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-CbP3mqPb.js";import"./with-selector-BzqyR66D.js";import"./useValueAsRef-bldhe-WH.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-DAafvjzp.js";import"./useOpenChangeComplete-T9K1huqN.js";import"./useTransitionStatus-DMaEG2l5.js";import"./useValueChanged-B6lujmvI.js";import"./store-DWolEDNL.js";import"./useBaseUiId-DjidA0ov.js";import"./composite-DrRmP47D.js";import"./inertValue-B4clGGSY.js";import"./usePopupHandleStore-BCK1EQDH.js";import"./DialogRoot-quFiBpaR.js";import"./x-CXZrWIWl.js";import"./input-C_YUpYpz.js";import"./field-presentation-C94CacWw.js";/* empty css                    */import"./useTranslation-B8zoky_E.js";const{expect:y,userEvent:a,waitFor:w,within:n}=__STORYBOOK_MODULE_TEST__;function b(e){const[r,o]=c.useState(e.open),[t,i]=c.useState(e.initialValue);return c.useEffect(()=>o(e.open),[e.open]),c.useEffect(()=>i(e.initialValue),[e.initialValue]),s.jsxs("div",{className:"pf-story-regular-stack",children:[s.jsx(v,{onClick:()=>o(!0),children:"Rename formula"}),s.jsx(f,{...e,open:r,initialValue:t,onOpenChange:l=>{o(l),e.onOpenChange(l)},onConfirm:async l=>{await e.onConfirm(l),i(l)}}),s.jsxs("p",{role:"status",className:"pf-story-note",children:["Saved name: ",t||"none"]})]})}const Ce={title:"Components/Overlays/Input Dialog",component:f,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Controlled single-text dialog used for renaming. Each opening resets the draft from initialValue. Enter confirms the trimmed text unless Shift is held. A blank value cannot be saved. While an async save is pending, the dialog disables its controls and blocks dismissal. Success closes the dialog and restores focus to the opener. Failure keeps the draft for retry."}}},args:{open:!1,initialValue:"Oat drink",title:"Rename formula",placeholder:"Formula name",confirmLabel:"Save name",cancelLabel:"Cancel",onConfirm:()=>{},onOpenChange:()=>{}},argTypes:{open:{control:"boolean"},initialValue:{control:"text"},title:{control:"text"},placeholder:{control:"text"},confirmLabel:{control:"text"},cancelLabel:{control:"text"},onConfirm:{action:"name confirmed"},onOpenChange:{action:"open changed"}},render:e=>s.jsx(b,{...e})},m={},p={args:{initialValue:""}},d={args:{title:void 0,placeholder:void 0,confirmLabel:void 0,cancelLabel:void 0}},u={play:async({canvasElement:e})=>{const r=n(e),o=r.getByRole("button",{name:"Rename formula"});await a.click(o);const t=n(await n(document.body).findByRole("dialog")),i=t.getByRole("textbox",{name:"Rename formula"});await a.clear(i),await a.type(i,"   "),await y(t.getByRole("button",{name:"Save name"})).toBeDisabled(),await a.type(i,"Barley drink  {Enter}"),await w(()=>y(r.getByRole("status")).toHaveTextContent("Saved name: Barley drink")),await y(o).toHaveFocus()}},g={play:async({canvasElement:e})=>{const o=n(e).getByRole("button",{name:"Rename formula"});await a.click(o);let t=n(await n(document.body).findByRole("dialog"));await a.clear(t.getByRole("textbox")),await a.type(t.getByRole("textbox"),"Unsaved name"),await a.click(t.getByRole("button",{name:"Cancel"})),await a.click(o),t=n(await n(document.body).findByRole("dialog")),await y(t.getByRole("textbox")).toHaveValue("Oat drink"),await a.click(t.getByRole("button",{name:"Cancel"}))}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:"{}",...m.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
