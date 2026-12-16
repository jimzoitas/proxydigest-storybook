import{j as i,r as m}from"./iframe-DlB6GblJ.js";import{S as l,F as p}from"./single-choice-filter-DV36ziu0.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-uRq3OSXk.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-Cz7kNuYf.js";import"./createLucideIcon-DVgpt0Mg.js";import"./AccordionPanel-Ds4UNujn.js";import"./useControlled-CFnJ5Oo1.js";import"./useIsoLayoutEffect-BOZQAQpi.js";import"./useRenderElement-rLyO6dM9.js";import"./CompositeList-cr083Mcr.js";import"./useCompositeListItem-C79Jlgx1.js";import"./useBaseUiId-CSFPF_E-.js";import"./reason-parts-uYyVAdbw.js";import"./useCollapsiblePanel-DYoA23CH.js";import"./useTransitionStatus-CkW-4sLP.js";import"./useAnimationFrame-CSr8fnoP.js";import"./useOnMount-CODIq-rm.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-J9gmerqb.js";import"./useValueAsRef-Cp7worCr.js";import"./useOpenChangeComplete-BNtigkJ6.js";import"./index-DN8APq1r.js";import"./index-Bf5mdbvN.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-DF5-HS7a.js";import"./RadioGroup-18o4s899.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-Cx6mIp0k.js";import"./CompositeRoot-CTN51q4m.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-DFJTDGNd.js";import"./CompositeItem-BUCuu4nh.js";import"./useCompositeItem-loUy_gbJ.js";import"./FieldItemContext-BLCs4Qt1.js";import"./useAriaLabelledBy-BKM4rLOn.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-P9jJU8A7.js";import"./radio-group-DBr8VOOp.js";/* empty css                 */import"./check-D_GRyyvY.js";import"./circle-CR1YRtN6.js";import"./RadioIndicator-igx5ixAu.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
