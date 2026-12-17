import{j as i,r as m}from"./iframe-DNGbE1LD.js";import{S as l,F as p}from"./single-choice-filter-BmDnCjBi.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-CwkVjNY3.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-DH2YOu58.js";import"./createLucideIcon-CG0royjr.js";import"./AccordionPanel-WPlh0Qgh.js";import"./useControlled-BSkPUjc4.js";import"./useIsoLayoutEffect-BKkh4FrF.js";import"./useRenderElement-BU5eSnX0.js";import"./CompositeList-BDntkHgD.js";import"./useCompositeListItem-k5nP5fcs.js";import"./useBaseUiId-C4ffB2c5.js";import"./reason-parts-TrAE7qLO.js";import"./useCollapsiblePanel-BZ4SmGFM.js";import"./useTransitionStatus-CtQ-HSPu.js";import"./useAnimationFrame-phmEvV0_.js";import"./useOnMount-COy-Y2DG.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-g5d6-SBu.js";import"./useValueAsRef-CjDRhE-R.js";import"./useOpenChangeComplete-Cp1Bf1og.js";import"./index-B22kCPBp.js";import"./index-DPFjA0pr.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-DRxfknKv.js";import"./RadioGroup-LjynVUZj.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-CxkpxAr-.js";import"./CompositeRoot-DvyP3OwB.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-uT4LEA0a.js";import"./CompositeItem-3trpVE5G.js";import"./useCompositeItem-yrD0cw7C.js";import"./FieldItemContext-CemlCEee.js";import"./useAriaLabelledBy-COP8Bvkv.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-Dd8WnPO7.js";import"./radio-group-B05VogjR.js";/* empty css                 */import"./check-DRilzqbI.js";import"./circle-CGcYobst.js";import"./RadioIndicator-C4n9KT5b.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
