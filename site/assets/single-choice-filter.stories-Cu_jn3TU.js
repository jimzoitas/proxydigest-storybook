import{j as i,r as m}from"./iframe-D5cnU-Q5.js";import{S as l,F as p}from"./single-choice-filter-DSSEWfPF.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-dGoFWtDf.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-ChYyxLBN.js";import"./createLucideIcon-B58riMH_.js";import"./AccordionPanel-lYfdLCat.js";import"./useControlled-60mtHsb_.js";import"./useIsoLayoutEffect-CXfdBHlt.js";import"./useRenderElement-JCIFqEXl.js";import"./CompositeList-BgzQiJta.js";import"./useCompositeListItem-CJC69uoV.js";import"./useBaseUiId-BOocwKDi.js";import"./reason-parts-CiUo_VvW.js";import"./useCollapsiblePanel-BD8pp7EV.js";import"./useTransitionStatus-CGwK3W5V.js";import"./useAnimationFrame-D__YizHB.js";import"./useOnMount-DaYv3Fts.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-DUghPPSd.js";import"./useValueAsRef-DC5xFxBB.js";import"./useOpenChangeComplete-BEA2dr5x.js";import"./index-hOQfYw2U.js";import"./index-Dag_H3TU.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-D3s3U2v5.js";import"./RadioGroup-Bx-NFJgl.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-x1YVYsZb.js";import"./CompositeRoot-bcdfztUD.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./DirectionContext-CJhLdfAX.js";import"./CompositeItem-BcxXRq9N.js";import"./useCompositeItem-drtxsLZ5.js";import"./FieldItemContext-C3ZMkKb4.js";import"./useAriaLabelledBy-DuUi0YKP.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-WccA2QYp.js";import"./radio-group-CrGqmdoX.js";/* empty css                 */import"./check-D7gRh3xW.js";import"./circle-yH8Nn73a.js";import"./RadioIndicator-BH87Ihiz.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
