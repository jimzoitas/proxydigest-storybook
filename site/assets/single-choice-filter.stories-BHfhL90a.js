import{j as i,r as m}from"./iframe-BO8qwF3U.js";import{S as l,F as p}from"./single-choice-filter-BYemgLIn.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-CgHDpGI4.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-CECGmE4P.js";import"./createLucideIcon-DBy6UvyE.js";import"./AccordionPanel-B2h-XYjP.js";import"./useControlled-BYwke4bE.js";import"./useIsoLayoutEffect-CGVokDqC.js";import"./useRenderElement-CQTZMYhI.js";import"./CompositeList-UZ7mYvBz.js";import"./useCompositeListItem-R-evizpM.js";import"./useBaseUiId-CRMKEYDc.js";import"./reason-parts-Bnjx8ex8.js";import"./useCollapsiblePanel-moN0jmr-.js";import"./useTransitionStatus-Kd0RIg5w.js";import"./useAnimationFrame-Cg75LZEs.js";import"./useOnMount-v9iYAIih.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-BOz7Mrvq.js";import"./useValueAsRef-CU6rYCiB.js";import"./useOpenChangeComplete-BjNp8Xyx.js";import"./index-BmjRwF56.js";import"./index-CLQWh1hF.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-ByW4Oq1S.js";import"./RadioGroup-DiRYntur.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-T2E4ZhQp.js";import"./CompositeRoot-VEFHfbuy.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext--aLiqhlN.js";import"./CompositeItem-BfS3FSUw.js";import"./useCompositeItem-D0RqAGpP.js";import"./FieldItemContext-CX3lWWMA.js";import"./useAriaLabelledBy-B6qO2i9d.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-BPVPwnDN.js";import"./radio-group-QIuF6EC7.js";/* empty css                 */import"./check-DFbhTpJr.js";import"./circle-D5jQ8BE3.js";import"./RadioIndicator-DlrxzfgC.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
