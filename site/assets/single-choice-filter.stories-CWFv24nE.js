import{j as i,r as m}from"./iframe-ItAp_0GE.js";import{S as l,F as p}from"./single-choice-filter-CwywgGX4.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-DX8raOW2.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-D1cpIePo.js";import"./createLucideIcon-DPHEKMmy.js";import"./AccordionPanel-mB4vVN2i.js";import"./useControlled-BQNJesl4.js";import"./useIsoLayoutEffect-DDWw1Ynz.js";import"./useRenderElement-Bn2aFjBJ.js";import"./CompositeList-CXbc7oVI.js";import"./useCompositeListItem-BGy67Hi8.js";import"./useBaseUiId-DJH3ehLG.js";import"./reason-parts-B4kE8WSv.js";import"./useCollapsiblePanel-0jFhPIsF.js";import"./useTransitionStatus-BRMdSh9N.js";import"./useAnimationFrame-UoUDdjKj.js";import"./useOnMount-CSTIfzBV.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-HbMWBegj.js";import"./useValueAsRef-etF0Ctre.js";import"./useOpenChangeComplete-BtmmzuBr.js";import"./index-DwHkVX_z.js";import"./index-a1qAhn8z.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-D2c_jmQQ.js";import"./RadioGroup-CP6eSAmq.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-Cwx36XQg.js";import"./CompositeRoot-CtrdUp7H.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-HX-vnGY-.js";import"./CompositeItem-_UIpuVNS.js";import"./useCompositeItem-Bj_SdMQC.js";import"./FieldItemContext-CZ1AVgyk.js";import"./useAriaLabelledBy-Cv3j06jh.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-Dy7OycmT.js";import"./radio-group-DashmvPA.js";/* empty css                 */import"./check-DTuP8fu7.js";import"./circle-BvOOaSLO.js";import"./RadioIndicator-CK2KwIGO.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
