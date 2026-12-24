import{j as i,r as m}from"./iframe-5QSDXv4I.js";import{S as l,F as p}from"./single-choice-filter-BqN7Piw3.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-B58n6d_O.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-B0eP41hu.js";import"./createLucideIcon-B0LATc6u.js";import"./AccordionPanel-Mah86xR1.js";import"./useControlled-m386SHpM.js";import"./useIsoLayoutEffect-DXNOcR2g.js";import"./useRenderElement-BSKaawJZ.js";import"./CompositeList-NhAm6nO8.js";import"./useCompositeListItem-D1GtVZc6.js";import"./useBaseUiId-CneiHNAg.js";import"./reason-parts-C0VYfhX_.js";import"./useCollapsiblePanel-BFlu89pU.js";import"./useTransitionStatus-BCFY-7cj.js";import"./useAnimationFrame-S99RLuN1.js";import"./useOnMount-BnGMAJpP.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-DX0UUkDV.js";import"./useValueAsRef-BqOXz-Sd.js";import"./useOpenChangeComplete-CumvkbLi.js";import"./index-CVO9Hsgf.js";import"./index-DZLiKZ1P.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-DGuC7t7a.js";import"./RadioGroup-D5u8_A6O.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-2FjEcqVL.js";import"./CompositeRoot-AdgIXnxH.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-D9IJpZG1.js";import"./CompositeItem-DiMhfnll.js";import"./useCompositeItem-CfFZneQ9.js";import"./FieldItemContext-D2rSQLTG.js";import"./useAriaLabelledBy-jO4z3s-2.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-HO2m8Cb4.js";import"./radio-group-upNiTsrb.js";/* empty css                 */import"./check-CSsNGx78.js";import"./circle-BWzZg-iB.js";import"./RadioIndicator-DIW5Xc04.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
