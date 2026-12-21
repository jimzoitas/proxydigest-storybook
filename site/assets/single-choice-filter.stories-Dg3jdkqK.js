import{j as i,r as m}from"./iframe-yIhSlcuK.js";import{S as l,F as p}from"./single-choice-filter-B2ZgVXEI.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-Bnytx8JW.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-Cu-qpiPF.js";import"./createLucideIcon-BSpqh-gR.js";import"./AccordionPanel-cYruMZs-.js";import"./useControlled-a4vqhXKm.js";import"./useIsoLayoutEffect-rHwyMDpf.js";import"./useRenderElement-CwkcOV9B.js";import"./CompositeList-COJM1TcW.js";import"./useCompositeListItem-D0ti9iuv.js";import"./useBaseUiId-B2lTwNQi.js";import"./reason-parts-DAprvRA2.js";import"./useCollapsiblePanel-BE6hypDh.js";import"./useTransitionStatus-BVi0KJTv.js";import"./useAnimationFrame-CEkCk-7y.js";import"./useOnMount-CvC6ii5B.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-Cdiq6E_6.js";import"./useValueAsRef-Dkuvnyzj.js";import"./useOpenChangeComplete-CLJ5plyY.js";import"./index-Y4p19Vab.js";import"./index-kToMZJJs.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-Ck2ohobw.js";import"./RadioGroup-BImZ6W1J.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-CAmqon_B.js";import"./CompositeRoot-C2jGA79Q.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-z7_rgODM.js";import"./CompositeItem-Cj1HD-gM.js";import"./useCompositeItem-DcO4iusV.js";import"./FieldItemContext-zDeZGqZ4.js";import"./useAriaLabelledBy-DrkF5cnk.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-Cmz4QnJD.js";import"./radio-group-CXGuhAYe.js";/* empty css                 */import"./check-Cgw-vWVs.js";import"./circle-c6KaYuSj.js";import"./RadioIndicator-BG28-yOd.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
