import{j as i,r as m}from"./iframe-kaZhZ5kv.js";import{S as l,F as p}from"./single-choice-filter-DpxcT4GO.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-Ba5Om6TB.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-BfdS_nPo.js";import"./createLucideIcon-DVygHP9j.js";import"./AccordionPanel-DAvQTgmR.js";import"./useControlled-rBQP8T81.js";import"./useIsoLayoutEffect-0aoN1t2m.js";import"./useRenderElement-CSKvWshP.js";import"./CompositeList-BDtKgTYV.js";import"./useCompositeListItem-zVU09y-E.js";import"./useBaseUiId-DrzR6nNk.js";import"./reason-parts-Cm2WIaOq.js";import"./useCollapsiblePanel-YICf2lZe.js";import"./useTransitionStatus-C45S3bye.js";import"./useAnimationFrame-DQgg7rGz.js";import"./useOnMount-D5XuR2U_.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-B_Q0RS63.js";import"./useValueAsRef-BA5wy_DM.js";import"./useOpenChangeComplete-CZ6CLb8K.js";import"./index-BlLHzIUY.js";import"./index-DY7IXam_.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-YAJ49N8-.js";import"./RadioGroup-D1kv5Klf.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-Cvp_oTS-.js";import"./CompositeRoot-Ci5vQV6a.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-CC6y-viV.js";import"./CompositeItem-Zmich9zn.js";import"./useCompositeItem-7NQEbatc.js";import"./FieldItemContext-T5MtbtaG.js";import"./useAriaLabelledBy-Jb49cZFz.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-CNQ9MUsP.js";import"./radio-group-n8aDp00-.js";/* empty css                 */import"./check-BfLn9z0E.js";import"./circle-CsVOYYA0.js";import"./RadioIndicator-Bsl9cXO8.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
