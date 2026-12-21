import{j as i,r as m}from"./iframe-BBISzmCI.js";import{S as l,F as p}from"./single-choice-filter-BJXD61ye.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-BaN0ol4H.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-BnyrXYkX.js";import"./createLucideIcon-D50Xmh0v.js";import"./AccordionPanel-CADLxfqk.js";import"./useControlled-BMNC4SoG.js";import"./useIsoLayoutEffect-K9V8E-lb.js";import"./useRenderElement-wfMbnF1W.js";import"./CompositeList-DfqJSdnS.js";import"./useCompositeListItem-BZmXtD-P.js";import"./useBaseUiId-DG92bvco.js";import"./reason-parts-CFO_jWR0.js";import"./useCollapsiblePanel-CBmuRmLe.js";import"./useTransitionStatus-BH9lDyop.js";import"./useAnimationFrame-c7pv5sj5.js";import"./useOnMount-BYuI2ix4.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-D3SxpvOQ.js";import"./useValueAsRef-DD6NltCK.js";import"./useOpenChangeComplete-BSeGJYrr.js";import"./index-C83iShbw.js";import"./index-DRdgurV_.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-TGvxt90D.js";import"./RadioGroup-Yhtqf_xI.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused--Xi4dqEj.js";import"./CompositeRoot-EVdyDWMk.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-CiKaytIZ.js";import"./CompositeItem-DjrN8_rQ.js";import"./useCompositeItem-ClXZyPYd.js";import"./FieldItemContext-CVhBNRKN.js";import"./useAriaLabelledBy-DfpEyk6E.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-DHm8UtBL.js";import"./radio-group--G9sUaW_.js";/* empty css                 */import"./check-BvM7-eVj.js";import"./circle-CSJ8ljLZ.js";import"./RadioIndicator-zfEgs2-d.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
