import{j as e}from"./iframe-CzpW173f.js";import{S as h,a as f,b as v,c as x,d as g,e as S,f as t,g as k}from"./select-DgJiXrlr.js";import{S as L}from"./sparkles-CL5TMXmF.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-KHXOXXo2.js";import"./createLucideIcon-Dkh4xIlP.js";import"./floating-BNEmHnI0.js";import"./check-BW1SQwf9.js";import"./SelectSeparator-NNCOl5TF.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useRenderElement-CDFnWESz.js";import"./ListboxSeparator-CdX62DCM.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./reason-parts-Dx51_rqx.js";import"./useIsoLayoutEffect-DINw2wbv.js";import"./FloatingRootStore-CVmwK-VA.js";import"./useOpenChangeComplete-B-F7-Vv6.js";import"./index-CEzLPitI.js";import"./index-BIQeTK83.js";import"./useAnimationFrame-Qs_UOnus.js";import"./useOnMount-DB7Wc4PX.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-CQaJgFAH.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BeMVJLU-.js";import"./with-selector-DGjZVxgu.js";import"./useTimeout-CRnBbclo.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-CxlKZozH.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BU1Aw197.js";import"./useValueAsRef-jLnKnzZL.js";import"./useLabelableId-Chx2VC6f.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-CEDkNPsR.js";import"./getPseudoElementBounds-B-oS7jAd.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-BQe0aSIf.js";import"./useOpenInteractionType-CINXpXPA.js";import"./useTypeahead-CgXYlhpe.js";import"./useButton-C0VOfb7x.js";import"./inertValue-DjEMFdnZ.js";import"./CompositeList-BWu9gb-d.js";import"./useCompositeListItem-Cxh36yN1.js";import"./usePositioner-Dcaioc86.js";import"./DirectionContext-BZAQtWcF.js";import"./useAnchoredPopupScrollLock-DlJl78B6.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-DzKpQNX0.js";import"./composite-DrRmP47D.js";import"./CSPContext-860AIiaV.js";const b=[{value:"apple",label:"Apple",description:"Crisp and sweet"},{value:"banana",label:"Banana",description:"Soft, high in potassium"},{value:"cherry",label:"Cherry",description:"Small stone fruit"},{value:"grape",label:"Grape",description:"Grows in bunches"},{value:"pear",label:"Pear",description:"Juicy, grainy flesh"}],w=[{value:"long",label:"Organic cold-pressed extra virgin olive oil from a single estate, harvested early in the season"},...Array.from({length:39},(r,a)=>({value:`ingredient-${a+1}`,label:`Ingredient ${a+1}`}))];function j({size:r,appearance:a,disabled:y,invalid:A,placeholder:G,defaultOpen:I,options:d,withDescriptions:O=!1}){const u=a==="ai-workspace";return e.jsx("div",{className:"pf-select-story-frame",children:e.jsx("div",{className:"pf-select-story-field",children:e.jsxs(h,{items:d,disabled:y,defaultOpen:I,defaultValue:null,children:[e.jsx(f,{"aria-label":"Ingredient",size:r,appearance:a,leadingIcon:u?e.jsx(L,{}):void 0,showIndicator:!u,"aria-invalid":A||void 0,children:e.jsx(v,{placeholder:G})}),e.jsx(x,{children:d.map(s=>e.jsx(t,{value:s.value,description:O?s.description:void 0,children:s.label},s.value))})]})})})}const We={title:"Design System Package/Select",parameters:{layout:"fullscreen"},args:{size:"medium",appearance:"default",disabled:!1,invalid:!1,placeholder:"Pick a fruit",defaultOpen:!1,options:b},argTypes:{size:{control:"inline-radio",options:["xsmall","small","medium","regular"]},appearance:{control:"inline-radio",options:["default","ai","ai-workspace"]},disabled:{control:"boolean"},invalid:{control:"boolean"},placeholder:{control:"text"},defaultOpen:{table:{disable:!0}},options:{table:{disable:!0}}},render:r=>e.jsx(j,{...r})},l={},i={args:{defaultOpen:!0}},o={args:{appearance:"ai",size:"small",placeholder:"Agent"}},n={args:{appearance:"ai-workspace",size:"small",placeholder:"Agent"}},p={args:{defaultOpen:!0},render:r=>e.jsx(j,{...r,withDescriptions:!0})},c={args:{defaultOpen:!0,options:w,placeholder:"Pick one"}},m={render:({size:r})=>e.jsx("div",{className:"pf-select-story-frame",children:e.jsx("div",{className:"pf-select-story-field",children:e.jsxs(h,{defaultOpen:!0,defaultValue:"apple",items:b,children:[e.jsx(f,{"aria-label":"Ingredient",size:r,children:e.jsx(v,{})}),e.jsxs(x,{children:[e.jsxs(g,{children:[e.jsx(S,{children:"Fruit"}),e.jsx(t,{value:"apple",children:"Apple"}),e.jsx(t,{value:"pear",children:"Pear"})]}),e.jsx(k,{}),e.jsxs(g,{children:[e.jsx(S,{children:"Berries"}),e.jsx(t,{value:"cherry",children:"Cherry"}),e.jsx(t,{value:"grape",disabled:!0,children:"Grape"})]})]})]})})})};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:"{}",...l.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    defaultOpen: true
  }
}`,...i.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    appearance: "ai",
    size: "small",
    placeholder: "Agent"
  }
}`,...o.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    appearance: "ai-workspace",
    size: "small",
    placeholder: "Agent"
  }
}`,...n.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    defaultOpen: true
  },
  render: args => <ExampleSelect {...args} withDescriptions />
}`,...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    defaultOpen: true,
    options: longList,
    placeholder: "Pick one"
  }
}`,...c.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: ({
    size
  }) => <div className="pf-select-story-frame">
      <div className="pf-select-story-field">
        <Select defaultOpen defaultValue="apple" items={fruits}>
          <SelectTrigger aria-label="Ingredient" size={size}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectGroupLabel>Fruit</SelectGroupLabel>
              <SelectItem value="apple">Apple</SelectItem>
              <SelectItem value="pear">Pear</SelectItem>
            </SelectGroup>
            <SelectSeparator />
            <SelectGroup>
              <SelectGroupLabel>Berries</SelectGroupLabel>
              <SelectItem value="cherry">Cherry</SelectItem>
              <SelectItem value="grape" disabled>
                Grape
              </SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
    </div>
}`,...m.parameters?.docs?.source}}};const Ne=["Playground","Open","AiAppearance","AiWorkspaceAppearance","WithDescription","LongList","WithGroups"];export{o as AiAppearance,n as AiWorkspaceAppearance,c as LongList,i as Open,l as Playground,p as WithDescription,m as WithGroups,Ne as __namedExportsOrder,We as default};
