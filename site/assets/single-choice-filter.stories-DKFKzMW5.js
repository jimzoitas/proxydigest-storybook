import{j as i,r as m}from"./iframe-CF2z4Ws0.js";import{S as l,F as p}from"./single-choice-filter-BoHCUg7f.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-DTJ0M10T.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-MTVQdi5U.js";import"./createLucideIcon-DYnutoXH.js";import"./AccordionPanel-BLrdcqxt.js";import"./useControlled-B9LLP6Zh.js";import"./useIsoLayoutEffect-CGVigsOD.js";import"./useRenderElement-BVlZt_kw.js";import"./CompositeList-D1Vpa01x.js";import"./useCompositeListItem-CKQWPvhI.js";import"./useBaseUiId-BkmxpZzc.js";import"./reason-parts-DpGyF_67.js";import"./useCollapsiblePanel-DkybTC1U.js";import"./useTransitionStatus-dfgLb1Df.js";import"./useAnimationFrame-L-HbKs6Q.js";import"./useOnMount-DfKOv3SJ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-B77OUowz.js";import"./useValueAsRef-tnYAwnbP.js";import"./useOpenChangeComplete-B2xS3UzN.js";import"./index-Ph_atVTc.js";import"./index-a-DXLTaZ.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-Dm-T6542.js";import"./RadioGroup-BrsLzWKJ.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-C4f9SbYg.js";import"./CompositeRoot-CRtRkbI1.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-DnvoCqye.js";import"./CompositeItem-BHQhbFpe.js";import"./useCompositeItem-Cli1hXaG.js";import"./FieldItemContext-BCt5U5gy.js";import"./useAriaLabelledBy-CTCVGS0I.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-A7HEWwG-.js";import"./radio-group-BVqXW6LT.js";/* empty css                 */import"./check--yL32eQp.js";import"./circle-BnQEKx7f.js";import"./RadioIndicator-B5Qk624G.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
