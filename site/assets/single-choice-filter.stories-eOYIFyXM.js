import{j as i,r as m}from"./iframe-DSBlVsdd.js";import{S as l,F as p}from"./single-choice-filter-2NRpw3LE.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-C9_rM36F.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-n5Yya_sH.js";import"./createLucideIcon-3LlaHaDx.js";import"./AccordionPanel-BPAPyjhN.js";import"./useControlled-B0h35ySc.js";import"./useIsoLayoutEffect-N2O5Q6ma.js";import"./useRenderElement-DaemTGC-.js";import"./CompositeList-CVEkbdgU.js";import"./useCompositeListItem-CQZeX4UR.js";import"./useBaseUiId-BKOXeksE.js";import"./reason-parts-PRaFrkBu.js";import"./useCollapsiblePanel-CQw0nKfT.js";import"./useTransitionStatus-oMmTXyce.js";import"./useAnimationFrame-DgPJ8S80.js";import"./useOnMount-DjVxe8j-.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-EDNHkg4E.js";import"./useValueAsRef-CiaYxANv.js";import"./useOpenChangeComplete-BlXnXrUA.js";import"./index-C9dlOU84.js";import"./index-CMJYfz5U.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-bywwXgLg.js";import"./RadioGroup-CFsKEMmZ.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-j6pDf1xK.js";import"./CompositeRoot-DaNbFSE4.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./DirectionContext-FvMcCCQW.js";import"./CompositeItem-BA28XnXt.js";import"./useCompositeItem-Chp16kmx.js";import"./FieldItemContext-Dze9xTCV.js";import"./useAriaLabelledBy-AQOwB2-b.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-C1bOaABk.js";import"./radio-group-Du8hRGPE.js";/* empty css                 */import"./check-DqbUCEgx.js";import"./circle-BGztooFL.js";import"./RadioIndicator-09cQ5RwY.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
