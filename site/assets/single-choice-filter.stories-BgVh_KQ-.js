import{j as i,r as m}from"./iframe-CdrNzxbz.js";import{S as l,F as p}from"./single-choice-filter-Bx0bFVEY.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-CQbxHCHq.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-BHbv8GVs.js";import"./createLucideIcon-DHIYYEhu.js";import"./AccordionPanel-BG9KAgkB.js";import"./useControlled-CwyI6AtU.js";import"./useIsoLayoutEffect-sX-TpW2v.js";import"./useRenderElement-DO47HeAi.js";import"./CompositeList-CkKTs3GC.js";import"./useCompositeListItem-TRsFRZOW.js";import"./useBaseUiId-BE5F3B6b.js";import"./reason-parts-CnUTA2QZ.js";import"./useCollapsiblePanel-CACzG2t8.js";import"./useTransitionStatus-Cko40ta9.js";import"./useAnimationFrame-BobLCPCK.js";import"./useOnMount-BBvqt76J.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-Biw_-IYa.js";import"./useValueAsRef-CuYQlG44.js";import"./useOpenChangeComplete-C2GINt8o.js";import"./index-CPO8H2r3.js";import"./index-CFPugEna.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-DTBWTUlJ.js";import"./RadioGroup-CJ3vWVy3.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-i_DukiX9.js";import"./CompositeRoot-BVcioojK.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-BTWO0dPR.js";import"./CompositeItem-C1T5Hjn5.js";import"./useCompositeItem-SSCnh8l-.js";import"./FieldItemContext-BHAMoB7r.js";import"./useAriaLabelledBy-BEX7PDGE.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-CoVnlUf6.js";import"./radio-group-BOu7vwCg.js";/* empty css                 */import"./check-BKchNxfa.js";import"./circle-orHr2lrl.js";import"./RadioIndicator-C7wT8IlG.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
