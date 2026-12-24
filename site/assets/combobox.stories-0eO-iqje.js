import{j as e,r as K}from"./iframe-BMpJfKQF.js";import{C as m,a as I,b as u,c as p,d as N,j as U,e as k,k as A,l as F,f as l,m as $,g as Y,h as J,i as Q}from"./combobox-HesYgtdq.js";import{i as X}from"./input-sizes-Ca1GUdUz.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-DbuexBu-.js";import"./x-CeqtDx2n.js";import"./createLucideIcon-0xnikPJF.js";import"./useRender-CYZLe7Kp.js";import"./useRenderElement-DGLI-SKB.js";import"./search-DbUNjh4I.js";import"./input-JGGIdQ12.js";import"./Input-DaN8TZeI.js";import"./useIsoLayoutEffect-BNeuv6u9.js";import"./useTimeout-BcHCrjqM.js";import"./useOnMount-BrM3B32C.js";import"./useSetFieldFocused-CX6hwvHQ.js";import"./useBaseUiId-V04snBY0.js";import"./reason-parts-Dmjqc6E2.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-CCBmQH1G.js";import"./floating-BNEmHnI0.js";import"./check-GWyjJljd.js";import"./chevron-down-DHh9gPoR.js";import"./button-DPetDSOj.js";import"./loader-circle-DEYq36nb.js";import"./sparkle-FoCh-nEN.js";import"./plus-N6nIvlbM.js";import"./sparkles-CxRNZKC5.js";import"./indicator-BmZ96yUG.js";import"./Button-DSr7hX26.js";import"./useButton-D0vJOMvc.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useControlled-BxuIqtgl.js";import"./ListboxSeparator-CCy13Ucw.js";import"./FloatingRootStore-CP2Xf5YY.js";import"./useOpenChangeComplete-P2XnoD96.js";import"./index--fd1x6oB.js";import"./index-DiMbhs-C.js";import"./useAnimationFrame-DZxbl1Fo.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-1j-y28vy.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-Bc5ZP2r_.js";import"./with-selector-9emyR8m2.js";import"./useTransitionStatus-BvU8I1xP.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-C6RIse4i.js";import"./getHighlightReason-DTAp6HVc.js";import"./getPseudoElementBounds-CrgPEoMp.js";import"./serializeValue-B8e3iXO-.js";import"./filter-D2S04IGN.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-CG8SvQhx.js";import"./DirectionContext-BZElKkFa.js";import"./useTypeahead-dAn7e6bF.js";import"./CompositeList-5TgH7ifX.js";import"./useCompositeListItem-B61Yih1q.js";import"./inertValue-B0s7X851.js";import"./usePositioner-KOsyxI0N.js";import"./useAnchoredPopupScrollLock-4UWTwLo0.js";import"./useInitialLiveRegionTextMutation-BxtKw2uC.js";const{expect:i,userEvent:s,waitFor:z,within:r}=__STORYBOOK_MODULE_TEST__,Z=["Apple","Banana","Cherry","Grape","Mango","Pear"],q=["Organic cold-pressed extra virgin olive oil from a single estate, harvested early in the season",...Array.from({length:59},(t,n)=>`Ingredient ${n+1}`)];function D(){return e.jsx(k,{children:t=>e.jsx(l,{value:t,children:t},t)})}function ee({size:t,disabled:n,multiple:o,invalid:a,placement:b,triggerAppearance:c,valueLayout:g,width:h,defaultOpen:L,defaultInputValue:P,items:d}){const x=a||void 0,H=b==="input"&&!o;return e.jsx("div",{className:"pf-combobox-story-frame",children:e.jsx("div",{className:"pf-combobox-story-field",children:e.jsxs(m,{items:d,multiple:o,disabled:n,defaultOpen:L,defaultInputValue:P,defaultValue:o?[d[0],d[2]]:void 0,children:[H?e.jsx(p,{"aria-label":"Ingredient",placeholder:"Search ingredients",size:t,"aria-invalid":x}):e.jsx(I,{"aria-label":"Ingredient",appearance:c,size:t,"aria-invalid":x,valueLayout:g,children:e.jsx(U,{placeholder:"Pick ingredients"})}),e.jsxs(u,{width:h,children:[!H&&e.jsx(p,{"aria-label":"Search ingredients",placeholder:"Search",size:"small"}),e.jsx(N,{children:"No ingredients found"}),e.jsx(D,{})]})]})})})}const ht={title:"Design System Package/Combobox",parameters:{layout:"fullscreen"},args:{size:"medium",disabled:!1,multiple:!1,invalid:!1,placement:"input",triggerAppearance:"default",valueLayout:"single-line",width:"default",defaultOpen:!1,items:Z},argTypes:{size:{control:"inline-radio",options:X},disabled:{control:"boolean"},multiple:{control:"boolean"},invalid:{control:"boolean"},placement:{control:"inline-radio",options:["input","popup"]},triggerAppearance:{control:"inline-radio",options:["default","inline","ghost-icon"],if:{arg:"placement",eq:"popup"},description:"Use inline for compact values next to a label. The popup keeps its own width."},valueLayout:{control:"inline-radio",options:["single-line","multiline"],if:{arg:"placement",eq:"popup"}},width:{control:"inline-radio",options:["default","search"]},defaultOpen:{table:{disable:!0}},defaultInputValue:{table:{disable:!0}},items:{table:{disable:!0}}},render:t=>e.jsx(ee,{...t})},f={},y={args:{defaultOpen:!0}},w={args:{defaultOpen:!0,placement:"popup",multiple:!0}},v={parameters:{docs:{description:{story:"Use ghost-icon beside the current chat title. Give the chevron a translated accessible name and keep search in the popup."}}},render:()=>e.jsxs(m,{items:["Oat drink","Plant protein","Berry bar"],children:[e.jsx(I,{size:"small",appearance:"ghost-icon","aria-label":"Switch chat"}),e.jsxs(u,{width:"search",children:[e.jsx(p,{"aria-label":"Search chats"}),e.jsx(N,{children:"No chats found"}),e.jsx(D,{})]})]}),play:async({canvasElement:t})=>{const n=r(t).getByRole("combobox",{name:"Switch chat"});await s.click(n);const o=r(t.ownerDocument.body),a=await o.findByRole("combobox",{name:"Search chats"});await s.type(a,"oat"),await s.click(await o.findByRole("option",{name:"Oat drink"})),await z(()=>i(n).toHaveFocus()),await i(n).toHaveAttribute("aria-expanded","false")}},C={parameters:{controls:{disable:!0},docs:{description:{story:"Set the ComboboxTrigger appearance to inline for a short value beside a label. The transparent trigger fits the value and keeps the chevron, visible keyboard focus and validation cue. Long values truncate within the available width. Use the search width on ComboboxContent to size the popup independently. Keep the default appearance for a full form field."}}},render:()=>e.jsx("div",{className:"pf-combobox-story-frame",children:e.jsxs("div",{className:"pf-combobox-story-field",children:[e.jsx("span",{id:"recipe-currency-label",children:"Recipe currency"})," ",e.jsxs(m,{items:["Euro (EUR)","US dollar (USD)","Pound (GBP)"],defaultValue:"Euro (EUR)",children:[e.jsx(I,{appearance:"inline","aria-labelledby":"recipe-currency-label",children:e.jsx(U,{})}),e.jsxs(u,{width:"search",children:[e.jsx(p,{"aria-label":"Search currencies"}),e.jsx(N,{children:"No currencies found"}),e.jsx(D,{})]})]})]})}),play:async({canvasElement:t})=>{const n=r(t).getByRole("combobox",{name:"Recipe currency"});await s.click(n);const o=r(t.ownerDocument.body),a=await o.findByRole("combobox",{name:"Search currencies"});await s.type(a,"USD"),await s.click(await o.findByRole("option",{name:"US dollar (USD)"})),await z(()=>i(n).toHaveTextContent("US dollar (USD)")),await i(n).toHaveAttribute("aria-expanded","false")}},O={name:q[0],metadata:"Supplier catalogue · Cold extraction, first harvest, single-estate production"},G={name:"Oat protein concentrate with a high fibre content for plant-based beverages and baking",metadata:"Organisation ingredient · Product reference OATPROTEINCONCENTRATEHIGHPROTEINHIGHFIBRE2026"},M=[{name:"Chickpea flour"},{name:"Brown rice flour",metadata:"Organization ingredient · BRF-204"},O,G];function V({item:t}){return e.jsxs("span",{children:[e.jsx("span",{children:t.name}),t.metadata&&e.jsx("span",{className:"pf-combobox-story-metadata",children:t.metadata})]})}function W({size:t,defaultValue:n,defaultOpen:o=!1}){return e.jsx("div",{className:"pf-combobox-story-frame",children:e.jsx("div",{className:"pf-combobox-story-review-field",children:e.jsxs(m,{items:M,defaultValue:n,defaultOpen:o,itemToStringLabel:a=>a.name,children:[e.jsx(I,{"aria-label":"Ingredient",size:t,valueLayout:"multiline",children:e.jsx(U,{children:a=>a?e.jsx(V,{item:a}):"Pick an ingredient"})}),e.jsxs(u,{width:"search",children:[e.jsx(p,{"aria-label":"Search ingredients",placeholder:"Search ingredients"}),e.jsx(k,{children:a=>e.jsx(l,{value:a,children:e.jsx(V,{item:a})},a.name)})]})]})})})}const B={parameters:{controls:{include:["size"]},docs:{description:{story:"Select an ingredient with metadata to see the field grow. The search popup opens at 400px for this compact field when space permits. Resize the viewport to check the narrower layout."}}},render:({size:t})=>e.jsx(W,{size:t,defaultValue:M[0]}),play:async({canvasElement:t})=>{const n=r(t).getByRole("combobox",{name:"Ingredient"}),o=r(t.ownerDocument.body),a=n.getBoundingClientRect().height;await s.click(n),await s.type(await o.findByRole("combobox",{name:"Search ingredients"}),"Brown"),await o.findByRole("option",{name:/^Brown rice flour/}),await s.keyboard("{ArrowDown}{Enter}");const b=await r(n).findByText("Organization ingredient · BRF-204");if(await z(()=>i(n).toHaveFocus()),a>0){const c=n.getBoundingClientRect();await i(c.height).toBeGreaterThanOrEqual(a),await i(b.getBoundingClientRect().bottom).toBeLessThanOrEqual(c.bottom)}}},j={parameters:{controls:{include:["size"]},docs:{description:{story:"Long ingredient names and details wrap inside the search popup, including the checked option. The field keeps its own width."}}},render:({size:t})=>e.jsx(W,{size:t,defaultValue:O,defaultOpen:!0}),play:async({canvasElement:t})=>{const o=await r(t.ownerDocument.body).findByRole("listbox"),a=r(o).getByRole("option",{selected:!0}),b=[r(a).getByText(O.name),r(o).getByText(G.name)],c=r(o).getByText(G.metadata);await i(r(a).getByText(O.metadata)).toBeVisible();const g=r(t).getByRole("combobox",{name:"Ingredient"}),h=o.closest(".pf-combobox-popup");h&&g.clientWidth>0&&await z(()=>{const L=parseFloat(getComputedStyle(h).getPropertyValue("--available-width")),P=Math.min(L,Math.max(400,g.getBoundingClientRect().width));i(h.getBoundingClientRect().width).toBeCloseTo(P,0);const d=t.ownerDocument.createRange();for(const x of b)d.selectNodeContents(x),i(d.getClientRects().length).toBeGreaterThan(1);i(c.scrollWidth).toBeLessThanOrEqual(c.clientWidth+1)})}},S={args:{defaultOpen:!0,defaultInputValue:"zzz"}},R={args:{defaultOpen:!0,items:q}},E={render:({size:t})=>e.jsx("div",{className:"pf-combobox-story-frame",children:e.jsx("div",{className:"pf-combobox-story-field",children:e.jsxs(m,{defaultOpen:!0,children:[e.jsx(p,{"aria-label":"Ingredient",placeholder:"Search ingredients",size:t}),e.jsx(u,{children:e.jsxs(k,{children:[e.jsxs(A,{children:[e.jsx(F,{children:"Fruit"}),e.jsx(l,{value:"Apple",children:"Apple"}),e.jsx(l,{value:"Pear",children:"Pear"})]}),e.jsx($,{}),e.jsxs(A,{children:[e.jsx(F,{children:"Berries"}),e.jsx(l,{value:"Cherry",children:"Cherry"}),e.jsx(l,{value:"Grape",disabled:!0,children:"Grape"})]})]})})]})})})},_=["Sensory panel","Texture","Taste"];function te(){const[t,n]=K.useState(_.slice(0,2));return e.jsxs(m,{multiple:!0,value:t,onValueChange:n,items:_,children:[e.jsxs(Y,{size:"small",appearance:"borderless",children:[t.map(o=>e.jsxs(J,{children:[o,e.jsx(Q,{label:`Remove ${o}`})]},o)),e.jsx(p,{"aria-label":"Tags",placeholder:"Add a tag…"})]}),e.jsx(u,{children:e.jsx(k,{children:o=>e.jsx(l,{value:o,children:o},o)})})]})}const T={render:()=>e.jsx(te,{}),parameters:{controls:{disable:!0}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:"{}",...f.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    defaultOpen: true
  }
}`,...y.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    defaultOpen: true,
    placement: "popup",
    multiple: true
  }
}`,...w.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: "Use ghost-icon beside the current chat title. Give the chevron a translated accessible name and keep search in the popup."
      }
    }
  },
  render: () => <Combobox items={["Oat drink", "Plant protein", "Berry bar"]}>
      <ComboboxTrigger size="small" appearance="ghost-icon" aria-label="Switch chat" />
      <ComboboxContent width="search">
        <ComboboxInput aria-label="Search chats" />
        <ComboboxEmpty>No chats found</ComboboxEmpty>
        <Items />
      </ComboboxContent>
    </Combobox>,
  play: async ({
    canvasElement
  }) => {
    const trigger = within(canvasElement).getByRole("combobox", {
      name: "Switch chat"
    });
    await userEvent.click(trigger);
    const body = within(canvasElement.ownerDocument.body);
    const search = await body.findByRole("combobox", {
      name: "Search chats"
    });
    await userEvent.type(search, "oat");
    await userEvent.click(await body.findByRole("option", {
      name: "Oat drink"
    }));
    await waitFor(() => expect(trigger).toHaveFocus());
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  }
}`,...v.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    },
    docs: {
      description: {
        story: "Set the ComboboxTrigger appearance to inline for a short value beside a label. The transparent trigger fits the value and keeps the chevron, visible keyboard focus and validation cue. Long values truncate within the available width. Use the search width on ComboboxContent to size the popup independently. Keep the default appearance for a full form field."
      }
    }
  },
  render: () => <div className="pf-combobox-story-frame">
      <div className="pf-combobox-story-field">
        <span id="recipe-currency-label">Recipe currency</span>{" "}
        <Combobox items={["Euro (EUR)", "US dollar (USD)", "Pound (GBP)"]} defaultValue="Euro (EUR)">
          <ComboboxTrigger appearance="inline" aria-labelledby="recipe-currency-label">
            <ComboboxValue />
          </ComboboxTrigger>
          <ComboboxContent width="search">
            <ComboboxInput aria-label="Search currencies" />
            <ComboboxEmpty>No currencies found</ComboboxEmpty>
            <Items />
          </ComboboxContent>
        </Combobox>
      </div>
    </div>,
  play: async ({
    canvasElement
  }) => {
    const trigger = within(canvasElement).getByRole("combobox", {
      name: "Recipe currency"
    });
    await userEvent.click(trigger);
    const body = within(canvasElement.ownerDocument.body);
    const search = await body.findByRole("combobox", {
      name: "Search currencies"
    });
    await userEvent.type(search, "USD");
    await userEvent.click(await body.findByRole("option", {
      name: "US dollar (USD)"
    }));
    await waitFor(() => expect(trigger).toHaveTextContent("US dollar (USD)"));
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  }
}`,...C.parameters?.docs?.source}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      include: ["size"]
    },
    docs: {
      description: {
        story: "Select an ingredient with metadata to see the field grow. The search popup opens at 400px for this compact field when space permits. Resize the viewport to check the narrower layout."
      }
    }
  },
  render: ({
    size
  }) => <ReviewPicker size={size} defaultValue={reviewIngredients[0]} />,
  play: async ({
    canvasElement
  }) => {
    const trigger = within(canvasElement).getByRole("combobox", {
      name: "Ingredient"
    });
    const page = within(canvasElement.ownerDocument.body);
    const singleLineHeight = trigger.getBoundingClientRect().height;
    await userEvent.click(trigger);
    await userEvent.type(await page.findByRole("combobox", {
      name: "Search ingredients"
    }), "Brown");
    await page.findByRole("option", {
      name: /^Brown rice flour/
    });
    await userEvent.keyboard("{ArrowDown}{Enter}");
    const metadata = await within(trigger).findByText("Organization ingredient · BRF-204");
    await waitFor(() => expect(trigger).toHaveFocus());
    if (singleLineHeight > 0) {
      const field = trigger.getBoundingClientRect();
      await expect(field.height).toBeGreaterThanOrEqual(singleLineHeight);
      await expect(metadata.getBoundingClientRect().bottom).toBeLessThanOrEqual(field.bottom);
    }
  }
}`,...B.parameters?.docs?.source}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      include: ["size"]
    },
    docs: {
      description: {
        story: "Long ingredient names and details wrap inside the search popup, including the checked option. The field keeps its own width."
      }
    }
  },
  render: ({
    size
  }) => <ReviewPicker size={size} defaultValue={oliveOil} defaultOpen />,
  play: async ({
    canvasElement
  }) => {
    const page = within(canvasElement.ownerDocument.body);
    const list = await page.findByRole("listbox");
    const checkedOption = within(list).getByRole("option", {
      selected: true
    });
    const names = [within(checkedOption).getByText(oliveOil.name), within(list).getByText(oatProtein.name)];
    const details = within(list).getByText(oatProtein.metadata);
    await expect(within(checkedOption).getByText(oliveOil.metadata)).toBeVisible();
    const trigger = within(canvasElement).getByRole("combobox", {
      name: "Ingredient"
    });
    const popup = list.closest(".pf-combobox-popup");
    if (popup && trigger.clientWidth > 0) {
      // The portable story runner has no layout. In Storybook, measure the real portal.
      await waitFor(() => {
        const available = parseFloat(getComputedStyle(popup).getPropertyValue("--available-width"));
        const expected = Math.min(available, Math.max(400, trigger.getBoundingClientRect().width));
        expect(popup.getBoundingClientRect().width).toBeCloseTo(expected, 0);
        const range = canvasElement.ownerDocument.createRange();
        for (const name of names) {
          range.selectNodeContents(name);
          expect(range.getClientRects().length).toBeGreaterThan(1);
        }
        expect(details.scrollWidth).toBeLessThanOrEqual(details.clientWidth + 1);
      });
    }
  }
}`,...j.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    defaultOpen: true,
    defaultInputValue: "zzz"
  }
}`,...S.parameters?.docs?.source}}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: {
    defaultOpen: true,
    items: longList
  }
}`,...R.parameters?.docs?.source}}};E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: ({
    size
  }) => <div className="pf-combobox-story-frame">
      <div className="pf-combobox-story-field">
        <Combobox defaultOpen>
          <ComboboxInput aria-label="Ingredient" placeholder="Search ingredients" size={size} />
          <ComboboxContent>
            <ComboboxList>
              <ComboboxGroup>
                <ComboboxGroupLabel>Fruit</ComboboxGroupLabel>
                <ComboboxItem value="Apple">Apple</ComboboxItem>
                <ComboboxItem value="Pear">Pear</ComboboxItem>
              </ComboboxGroup>
              <ComboboxSeparator />
              <ComboboxGroup>
                <ComboboxGroupLabel>Berries</ComboboxGroupLabel>
                <ComboboxItem value="Cherry">Cherry</ComboboxItem>
                <ComboboxItem value="Grape" disabled>
                  Grape
                </ComboboxItem>
              </ComboboxGroup>
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </div>
    </div>
}`,...E.parameters?.docs?.source}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () => <BorderlessTagsExample />,
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...T.parameters?.docs?.source}}};const gt=["Playground","Open","PopupSearch","ChatSwitcher","InlineCurrency","IngredientReview","PopupSearchMultiline","Empty","LongList","WithGroups","BorderlessTags"];export{T as BorderlessTags,v as ChatSwitcher,S as Empty,B as IngredientReview,C as InlineCurrency,R as LongList,y as Open,f as Playground,w as PopupSearch,j as PopupSearchMultiline,E as WithGroups,gt as __namedExportsOrder,ht as default};
