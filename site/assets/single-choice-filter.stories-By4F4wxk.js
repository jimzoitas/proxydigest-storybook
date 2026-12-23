import{j as i,r as m}from"./iframe--lUCpGgJ.js";import{S as l,F as p}from"./single-choice-filter-C_KHcS8_.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-D5Gn-rM4.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-DSLFFfBO.js";import"./createLucideIcon-C5mvLbmv.js";import"./AccordionPanel-DFl6z1H5.js";import"./useControlled-CtK9112n.js";import"./useIsoLayoutEffect-bOg3ttA8.js";import"./useRenderElement-p3KQMu65.js";import"./CompositeList-CEWjbYfm.js";import"./useCompositeListItem-CT3YTGHT.js";import"./useBaseUiId-CmvV9zgr.js";import"./reason-parts-DcNCdtyY.js";import"./useCollapsiblePanel-e1gh21lc.js";import"./useTransitionStatus-DUmdn6aK.js";import"./useAnimationFrame-DJlJwFVj.js";import"./useOnMount-CKiozzbL.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-BnJoqPgA.js";import"./useValueAsRef-BSBUC7yl.js";import"./useOpenChangeComplete-BwGWjLw_.js";import"./index-DF6pDMWZ.js";import"./index-yd6ni-bC.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-CLntik08.js";import"./RadioGroup-DyYwz-ak.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-WlS383F-.js";import"./CompositeRoot-CevENbg5.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-CKSJ0XQW.js";import"./CompositeItem-Td_is5bR.js";import"./useCompositeItem-CgQ7HqzT.js";import"./FieldItemContext-De6p-tkx.js";import"./useAriaLabelledBy-BBo-BAJ7.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-B9-UOONt.js";import"./radio-group-GOaveHuZ.js";/* empty css                 */import"./check-DeM7WbxY.js";import"./circle-DNBJ8ZGw.js";import"./RadioIndicator-BM7co08D.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
