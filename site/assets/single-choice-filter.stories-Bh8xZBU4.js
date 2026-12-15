import{j as i,r as m}from"./iframe-BsAl6Sa_.js";import{S as l,F as p}from"./single-choice-filter-Cs8Ua4nJ.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-DIJYX6w9.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-BMkjelGs.js";import"./createLucideIcon-EFLhlGgX.js";import"./AccordionPanel-B5K0GMaQ.js";import"./useControlled-rr0lp921.js";import"./useIsoLayoutEffect-M-4Wpauv.js";import"./useRenderElement-gHkvd7fG.js";import"./CompositeList-D8hnLZk9.js";import"./useCompositeListItem-BZXHJN1L.js";import"./useBaseUiId-0TWKCUhR.js";import"./reason-parts-DqKsdC5t.js";import"./useCollapsiblePanel-Im7JBfmX.js";import"./useTransitionStatus-gHQJ3Dxh.js";import"./useAnimationFrame-gSJXAqu9.js";import"./useOnMount-DYUkjYsl.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-C1qVtmOK.js";import"./useValueAsRef-DSRaxZ7I.js";import"./useOpenChangeComplete-DtN4XdSP.js";import"./index-CzcO0qz7.js";import"./index-B9TONg8Z.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-x1zgUIn0.js";import"./RadioGroup-Dm1iP38M.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-Dp_0VIDL.js";import"./CompositeRoot-Bo9Uj5Z1.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./DirectionContext-DV8-hmN6.js";import"./CompositeItem-dWTGbagm.js";import"./useCompositeItem-DZw9fRZB.js";import"./FieldItemContext-DN1xGt3P.js";import"./useAriaLabelledBy-BrznEApA.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-2gSlFyzD.js";import"./radio-group-Du0TSOP9.js";/* empty css                 */import"./check-04HTCRAw.js";import"./circle-BTxj4ROb.js";import"./RadioIndicator-BG1NPbxO.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
