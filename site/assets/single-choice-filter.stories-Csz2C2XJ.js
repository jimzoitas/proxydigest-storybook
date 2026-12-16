import{j as i,r as m}from"./iframe-IrDTGiWi.js";import{S as l,F as p}from"./single-choice-filter-DQpL3NT3.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-N_lLQdb6.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-DGSnAI0u.js";import"./createLucideIcon-CDeiKUBa.js";import"./AccordionPanel-CyVGIBkR.js";import"./useControlled-ulFlMTAJ.js";import"./useIsoLayoutEffect-AihMj8VP.js";import"./useRenderElement-CPCQbTbF.js";import"./CompositeList-DRjlYxS8.js";import"./useCompositeListItem-B6NzK_Gi.js";import"./useBaseUiId-BFHsJs3M.js";import"./reason-parts-bZI5Q683.js";import"./useCollapsiblePanel-D--KXe7D.js";import"./useTransitionStatus-BW4SZMFc.js";import"./useAnimationFrame-DMVsKf-k.js";import"./useOnMount-Dflp9aT-.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-BgI6cLjt.js";import"./useValueAsRef-CX8Ga49Y.js";import"./useOpenChangeComplete-Bh1BeCL1.js";import"./index-CS9r_v_1.js";import"./index-D6et2Ewu.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-CXhKe4zg.js";import"./RadioGroup-Bzpa-4Il.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-DA72ME_U.js";import"./CompositeRoot-4eJHwQa8.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-C60_knaI.js";import"./CompositeItem-C6XyvTuH.js";import"./useCompositeItem-CXaHeRGz.js";import"./FieldItemContext-Bcia2niG.js";import"./useAriaLabelledBy-fEAXAx2s.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-BOG0-026.js";import"./radio-group-Guyjs7tV.js";/* empty css                 */import"./check-Dk8m_sYN.js";import"./circle-C076fS7Z.js";import"./RadioIndicator-MAovagUR.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    value: "shared"
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("radio", {
      name: "Shared with me"
    })).toBeChecked();
    await userEvent.click(canvas.getByRole("button", {
      name: "Clear Owner filter"
    }));
    await expect(canvas.getByRole("radio", {
      name: "All"
    })).toBeChecked();
    await expect(canvas.getByRole("button", {
      name: "Owner"
    })).toHaveFocus();
  }
}`,...a.parameters?.docs?.source}}};const ce=["Owner","RestoredSelection"];export{o as Owner,a as RestoredSelection,ce as __namedExportsOrder,pe as default};
